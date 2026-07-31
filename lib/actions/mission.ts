"use server";

import { requireUser } from "@/lib/auth/guards";
import {
  recordQuizAttempt,
  hasPassedQuiz,
  saveDraft as persistDraft,
  validateMissionAndAward,
} from "@/lib/data/participant";
import { scoreQuiz } from "@/lib/domain/quiz";
import { validateSubmission } from "@/lib/domain/submission";
import {
  evaluateMissionValidation,
  VALIDATION_METHOD,
  VALIDATION_DISCLAIMER,
} from "@/lib/domain/validation";
import { COMPETENCIES } from "@/lib/domain/missions";
import { MISSION_SLUG, QUIZ_QUESTIONS } from "@/lib/missions/comprendre-le-modele";

const SUBMISSION_FIELD_NAMES = [
  "clientCompany",
  "desiredResult",
  "idealProspect",
  "prospectAction",
  "journeyExplanation",
  "leadNotClient",
  "commercialVsDelivery",
] as const;

function readSubmission(formData: FormData) {
  const payload: Record<string, string> = {
    caseKey: String(formData.get("caseKey") ?? ""),
  };
  for (const name of SUBMISSION_FIELD_NAMES) {
    payload[name] = String(formData.get(name) ?? "");
  }
  return payload;
}

/* ------------------------------ Quiz ------------------------------ */

export type QuizQuestionFeedback = {
  id: string;
  prompt: string;
  selectedLabel: string | null;
  correctLabel: string;
  correct: boolean;
  explanation: string;
};

export type QuizState = {
  submitted: boolean;
  score?: number;
  total?: number;
  passed?: boolean;
  perQuestion?: QuizQuestionFeedback[];
};

export async function submitQuiz(
  _prev: QuizState,
  formData: FormData,
): Promise<QuizState> {
  const user = await requireUser();

  const answers: Record<string, string> = {};
  for (const q of QUIZ_QUESTIONS) {
    const v = formData.get(q.id);
    if (typeof v === "string" && v) answers[q.id] = v;
  }

  const result = scoreQuiz(QUIZ_QUESTIONS, answers);
  await recordQuizAttempt(
    user.id,
    MISSION_SLUG,
    answers,
    result.score,
    result.total,
    result.passed,
  );

  const perQuestion: QuizQuestionFeedback[] = result.perQuestion.map((r) => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === r.id)!;
    const selected = q.options.find((o) => o.id === r.selectedOptionId);
    const correct = q.options.find((o) => o.id === r.correctOptionId)!;
    return {
      id: r.id,
      prompt: q.prompt,
      selectedLabel: selected ? selected.label : null,
      correctLabel: correct.label,
      correct: r.correct,
      explanation: r.explanation,
    };
  });

  return {
    submitted: true,
    score: result.score,
    total: result.total,
    passed: result.passed,
    perQuestion,
  };
}

/* --------------------------- Livrable ----------------------------- */

export type SubmissionState = {
  status: "idle" | "saved" | "error" | "validated";
  message?: string;
  fieldErrors?: Record<string, string>;
};

/** Sauvegarde de brouillon (formAction direct, sans état de retour). */
export async function saveDraftAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const payload = readSubmission(formData);
  await persistDraft(user.id, MISSION_SLUG, payload);
}

export async function submitDeliverable(
  _prev: SubmissionState,
  formData: FormData,
): Promise<SubmissionState> {
  const user = await requireUser();
  const payload = readSubmission(formData);

  const validation = validateSubmission(payload);
  const quizPassed = await hasPassedQuiz(user.id, MISSION_SLUG);

  if (!validation.valid) {
    return {
      status: "error",
      message: "Complète tous les champs pour pouvoir valider.",
      fieldErrors: validation.fieldErrors,
    };
  }

  const outcome = evaluateMissionValidation({
    quizPassed,
    submissionValid: validation.valid,
  });

  if (!outcome.validated) {
    return {
      status: "error",
      message: outcome.reasons.join(" "),
    };
  }

  await validateMissionAndAward(
    user.id,
    MISSION_SLUG,
    validation.data,
    COMPETENCIES.UNDERSTAND_SERVICE_MODEL,
    VALIDATION_METHOD,
    { disclaimer: VALIDATION_DISCLAIMER },
  );

  return { status: "validated", message: VALIDATION_DISCLAIMER };
}
