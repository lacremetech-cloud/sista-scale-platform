import { describe, it, expect } from "vitest";
import { scoreQuiz, QUIZ_PASS_THRESHOLD } from "@/lib/domain/quiz";
import { QUIZ_QUESTIONS } from "@/lib/missions/comprendre-le-modele";

function allCorrect(): Record<string, string> {
  return Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, q.correctOptionId]));
}

describe("scoreQuiz", () => {
  it("seuil de réussite à 80 %", () => {
    expect(QUIZ_PASS_THRESHOLD).toBe(0.8);
  });

  it("toutes les bonnes réponses => réussite et score plein", () => {
    const r = scoreQuiz(QUIZ_QUESTIONS, allCorrect());
    expect(r.score).toBe(QUIZ_QUESTIONS.length);
    expect(r.total).toBe(QUIZ_QUESTIONS.length);
    expect(r.passed).toBe(true);
  });

  it("une réponse manquante compte comme incorrecte", () => {
    const answers = allCorrect();
    const firstId = QUIZ_QUESTIONS[0]!.id;
    delete answers[firstId];
    const r = scoreQuiz(QUIZ_QUESTIONS, answers);
    expect(r.score).toBe(QUIZ_QUESTIONS.length - 1);
    const first = r.perQuestion.find((p) => p.id === firstId)!;
    expect(first.correct).toBe(false);
    expect(first.selectedOptionId).toBeNull();
  });

  it("sous le seuil => échec, mais chaque question porte une explication", () => {
    // 5/7 ≈ 71 % < 80 %
    const answers = allCorrect();
    answers[QUIZ_QUESTIONS[0]!.id] = "z";
    answers[QUIZ_QUESTIONS[1]!.id] = "z";
    const r = scoreQuiz(QUIZ_QUESTIONS, answers);
    expect(r.passed).toBe(false);
    for (const p of r.perQuestion) {
      expect(p.explanation.length).toBeGreaterThan(0);
    }
  });
});
