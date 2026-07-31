"use client";

import { useActionState, useState } from "react";
import { submitQuiz, type QuizState } from "@/lib/actions/mission";
import { cn } from "@/lib/cn";

type QuizQuestionView = {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
};

export function Quiz({ questions }: { questions: QuizQuestionView[] }) {
  const [state, formAction, pending] = useActionState<QuizState, FormData>(
    submitQuiz,
    { submitted: false },
  );
  const [round, setRound] = useState(0);

  return (
    <div>
      <form key={round} action={formAction} className="space-y-6">
        {questions.map((q, index) => (
          <fieldset
            key={q.id}
            className="rounded-card border border-ss-mauve/15 bg-ss-plum/30 p-5"
          >
            <legend className="px-1 font-sora text-base font-semibold text-ss-ink">
              {index + 1}. {q.prompt}
            </legend>
            <div className="mt-3 space-y-2">
              {q.options.map((o) => (
                <label
                  key={o.id}
                  className="flex cursor-pointer items-start gap-3 rounded-card border border-transparent px-3 py-2 hover:border-ss-mauve/30"
                >
                  <input
                    type="radio"
                    name={q.id}
                    value={o.id}
                    required
                    className="mt-1 h-4 w-4 accent-[color:rgb(var(--ss-mauve-rgb))]"
                  />
                  <span className="font-inter text-sm text-ss-ink">{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <button
          type="submit"
          disabled={pending}
          className="rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-3 font-sora font-bold text-ss-black shadow-cta transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-none"
        >
          {pending ? "Vérification…" : "Vérifier mes réponses"}
        </button>
      </form>

      {state.submitted ? (
        <div
          aria-live="polite"
          className="mt-6 space-y-4 rounded-card border border-ss-mauve/20 bg-ss-plum/40 p-5"
        >
          <p
            className={cn(
              "font-sora text-lg font-bold",
              state.passed ? "text-ss-mint" : "text-ss-mauve-bright",
            )}
          >
            {state.passed
              ? `Réussi — ${state.score}/${state.total}. Tu as compris l'essentiel.`
              : `${state.score}/${state.total}. Pas encore atteint (il faut 80 %). Relis les explications puis recommence.`}
          </p>

          <ul className="space-y-3">
            {state.perQuestion?.map((r) => (
              <li
                key={r.id}
                className="rounded-card border border-ss-mauve/15 bg-ss-black/30 p-4"
              >
                <p className="font-inter text-sm font-semibold text-ss-ink">
                  {r.correct ? "✔ Correct" : "✘ À revoir"} — {r.prompt}
                </p>
                {!r.correct ? (
                  <p className="mt-1 font-inter text-sm text-ss-muted">
                    Bonne réponse : <span className="text-ss-mint">{r.correctLabel}</span>
                  </p>
                ) : null}
                <p className="mt-1 font-inter text-sm text-ss-muted">{r.explanation}</p>
              </li>
            ))}
          </ul>

          {!state.passed ? (
            <button
              type="button"
              onClick={() => setRound((r) => r + 1)}
              className="rounded-pill border border-ss-mauve/40 px-5 py-2.5 font-sora text-sm font-semibold text-ss-ink hover:bg-ss-mauve/10 focus-visible:outline-none"
            >
              Recommencer le quiz
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
