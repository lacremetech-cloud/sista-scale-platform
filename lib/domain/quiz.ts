/** Scoring de quiz (fonction pure). Seuil de réussite : 80 %. */

export type QuizOption = { id: string; label: string };

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  /** Explication affichée quelle que soit la réponse (jamais un simple « faux »). */
  explanation: string;
};

export type QuizAnswers = Record<string, string>;

export type QuizQuestionResult = {
  id: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  correct: boolean;
  explanation: string;
};

export type QuizResult = {
  score: number;
  total: number;
  ratio: number;
  passed: boolean;
  perQuestion: QuizQuestionResult[];
};

export const QUIZ_PASS_THRESHOLD = 0.8;

export function scoreQuiz(
  questions: QuizQuestion[],
  answers: QuizAnswers,
): QuizResult {
  const perQuestion: QuizQuestionResult[] = questions.map((q) => {
    const selectedOptionId = answers[q.id] ?? null;
    const correct = selectedOptionId === q.correctOptionId;
    return {
      id: q.id,
      selectedOptionId,
      correctOptionId: q.correctOptionId,
      correct,
      explanation: q.explanation,
    };
  });

  const total = questions.length;
  const score = perQuestion.filter((r) => r.correct).length;
  const ratio = total === 0 ? 0 : score / total;
  return {
    score,
    total,
    ratio,
    passed: total > 0 && ratio >= QUIZ_PASS_THRESHOLD,
    perQuestion,
  };
}
