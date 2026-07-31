"use client";

import { useActionState } from "react";
import {
  submitDeliverable,
  saveDraftAction,
  type SubmissionState,
} from "@/lib/actions/mission";
import { ValidationCelebration } from "@/components/platform/ValidationCelebration";

type CaseChoice = { key: string; label: string };
type FieldDef = { name: string; label: string; long: boolean };

export function SubmissionForm({
  cases,
  fields,
  initial,
  quizPassed,
}: {
  cases: CaseChoice[];
  fields: FieldDef[];
  initial: Record<string, string>;
  quizPassed: boolean;
}) {
  const [state, formAction, pending] = useActionState<SubmissionState, FormData>(
    submitDeliverable,
    { status: "idle" },
  );

  if (state.status === "validated") {
    return <ValidationCelebration disclaimer={state.message ?? ""} />;
  }

  const err = (name: string) => state.fieldErrors?.[name];

  return (
    <form action={formAction} className="space-y-6">
      {!quizPassed ? (
        <p className="rounded-card border border-ss-mauve/25 bg-ss-mauve/5 px-4 py-3 font-inter text-sm text-ss-ink">
          Réussis d&apos;abord le quiz ci-dessus : la validation vérifie le quiz
          <span aria-hidden="true"> </span>et le livrage complet.
        </p>
      ) : null}

      <fieldset className="rounded-card border border-ss-mauve/15 bg-ss-plum/30 p-5">
        <legend className="px-1 font-sora text-base font-semibold text-ss-ink">
          Choisis un cas
        </legend>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {cases.map((c) => (
            <label
              key={c.key}
              className="flex cursor-pointer items-center gap-3 rounded-card border border-transparent px-3 py-2 hover:border-ss-mauve/30"
            >
              <input
                type="radio"
                name="caseKey"
                value={c.key}
                defaultChecked={initial.caseKey === c.key}
                required
                className="h-4 w-4 accent-[color:rgb(var(--ss-mauve-rgb))]"
              />
              <span className="font-inter text-sm text-ss-ink">{c.label}</span>
            </label>
          ))}
        </div>
        {err("caseKey") ? (
          <p className="mt-2 font-inter text-sm text-ss-mauve-bright">{err("caseKey")}</p>
        ) : null}
      </fieldset>

      {fields.map((f) => {
        const fieldId = `field-${f.name}`;
        const message = err(f.name);
        return (
          <div key={f.name}>
            <label
              htmlFor={fieldId}
              className="block font-inter text-sm font-medium text-ss-ink"
            >
              {f.label}
            </label>
            {f.long ? (
              <textarea
                id={fieldId}
                name={f.name}
                rows={3}
                defaultValue={initial[f.name] ?? ""}
                aria-invalid={message ? true : undefined}
                aria-describedby={message ? `${fieldId}-error` : undefined}
                className="mt-2 w-full rounded-card border border-ss-mauve/25 bg-ss-black/40 px-3 py-2 font-inter text-sm text-ss-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ss-mauve-bright"
              />
            ) : (
              <input
                id={fieldId}
                name={f.name}
                type="text"
                defaultValue={initial[f.name] ?? ""}
                aria-invalid={message ? true : undefined}
                aria-describedby={message ? `${fieldId}-error` : undefined}
                className="mt-2 w-full rounded-card border border-ss-mauve/25 bg-ss-black/40 px-3 py-2 font-inter text-sm text-ss-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ss-mauve-bright"
              />
            )}
            {message ? (
              <p
                id={`${fieldId}-error`}
                className="mt-1 font-inter text-sm text-ss-mauve-bright"
              >
                {message}
              </p>
            ) : null}
          </div>
        );
      })}

      {state.status === "error" && state.message ? (
        <p aria-live="polite" className="font-inter text-sm text-ss-mauve-bright">
          {state.message}
        </p>
      ) : null}
      {state.status === "saved" && state.message ? (
        <p aria-live="polite" className="font-inter text-sm text-ss-mint">
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          formAction={saveDraftAction}
          className="rounded-pill border border-ss-mauve/40 px-5 py-2.5 font-sora text-sm font-semibold text-ss-ink hover:bg-ss-mauve/10 focus-visible:outline-none"
        >
          Enregistrer le brouillon
        </button>
        <button
          type="submit"
          disabled={pending}
          className="rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-2.5 font-sora font-bold text-ss-black shadow-cta transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-none"
        >
          {pending ? "Validation…" : "Valider mon livrable"}
        </button>
      </div>
    </form>
  );
}
