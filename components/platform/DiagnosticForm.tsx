"use client";

import { useActionState } from "react";
import { submitDiagnostic, type OnboardingState } from "@/lib/actions/onboarding";
import {
  SITUATIONS,
  DIGITAL_EXPERIENCES,
  AVAILABILITIES,
  GOALS,
  OBSTACLES,
  PREFERRED_CASES,
  type Choice,
} from "@/lib/domain/diagnostic";

function RadioGroup({
  name,
  legend,
  choices,
  required,
  error,
}: {
  name: string;
  legend: string;
  choices: Choice[];
  required?: boolean;
  error?: string;
}) {
  return (
    <fieldset className="rounded-card border border-ss-mauve/15 bg-ss-plum/30 p-5">
      <legend className="px-1 font-sora text-base font-semibold text-ss-ink">
        {legend}
      </legend>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {choices.map((c) => (
          <label
            key={c.value}
            className="flex cursor-pointer items-center gap-3 rounded-card border border-transparent px-3 py-2 hover:border-ss-mauve/30"
          >
            <input
              type="radio"
              name={name}
              value={c.value}
              required={required}
              className="h-4 w-4 accent-[color:rgb(var(--ss-mauve-rgb))]"
            />
            <span className="font-inter text-sm text-ss-ink">{c.label}</span>
          </label>
        ))}
      </div>
      {error ? (
        <p className="mt-2 font-inter text-sm text-ss-mauve-bright">{error}</p>
      ) : null}
    </fieldset>
  );
}

export function DiagnosticForm() {
  const [state, formAction, pending] = useActionState<OnboardingState, FormData>(
    submitDiagnostic,
    { status: "idle" },
  );
  const err = (name: string) => state.fieldErrors?.[name];

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="first_name" className="block font-inter text-sm font-medium text-ss-ink">
          Ton prénom
        </label>
        <input
          id="first_name"
          name="first_name"
          type="text"
          required
          autoComplete="given-name"
          aria-invalid={err("first_name") ? true : undefined}
          className="mt-2 w-full max-w-sm rounded-card border border-ss-mauve/25 bg-ss-black/40 px-3 py-2 font-inter text-sm text-ss-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ss-mauve-bright"
        />
        {err("first_name") ? (
          <p className="mt-1 font-inter text-sm text-ss-mauve-bright">{err("first_name")}</p>
        ) : null}
      </div>

      <RadioGroup name="current_situation" legend="Ta situation actuelle" choices={SITUATIONS} required error={err("current_situation")} />
      <RadioGroup name="digital_experience" legend="Ton expérience du digital" choices={DIGITAL_EXPERIENCES} required error={err("digital_experience")} />
      <RadioGroup name="weekly_availability" legend="Ton temps disponible par semaine" choices={AVAILABILITIES} required error={err("weekly_availability")} />
      <RadioGroup name="primary_goal" legend="Ton objectif principal" choices={GOALS} required error={err("primary_goal")} />
      <RadioGroup name="main_obstacle" legend="Ton principal blocage aujourd'hui" choices={OBSTACLES} required error={err("main_obstacle")} />
      <RadioGroup name="preferred_case" legend="Le cas qui t'attire le plus (facultatif)" choices={PREFERRED_CASES} error={err("preferred_case")} />

      {state.status === "error" && state.message ? (
        <p aria-live="polite" className="font-inter text-sm text-ss-mauve-bright">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-3 font-sora font-bold text-ss-black shadow-cta transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-none"
      >
        {pending ? "Enregistrement…" : "Valider mon diagnostic"}
      </button>
    </form>
  );
}
