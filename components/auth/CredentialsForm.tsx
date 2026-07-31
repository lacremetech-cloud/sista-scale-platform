"use client";

import { useActionState } from "react";
import type { AuthActionState } from "@/lib/actions/auth";

type Action = (
  prev: AuthActionState,
  formData: FormData,
) => Promise<AuthActionState>;

export function CredentialsForm({
  action,
  submitLabel,
  autoComplete,
}: {
  action: Action;
  submitLabel: string;
  autoComplete: "current-password" | "new-password";
}) {
  const [state, formAction, pending] = useActionState<AuthActionState, FormData>(
    action,
    { status: "idle" },
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block font-inter text-sm font-medium text-ss-ink">
          Adresse email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-card border border-ss-mauve/25 bg-ss-black/40 px-3 py-2 font-inter text-sm text-ss-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ss-mauve-bright"
        />
      </div>
      <div>
        <label htmlFor="password" className="block font-inter text-sm font-medium text-ss-ink">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={autoComplete}
          className="mt-2 w-full rounded-card border border-ss-mauve/25 bg-ss-black/40 px-3 py-2 font-inter text-sm text-ss-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ss-mauve-bright"
        />
        <p className="mt-1 font-inter text-xs text-ss-muted">Au moins 8 caractères.</p>
      </div>

      {state.status === "error" && state.message ? (
        <p aria-live="polite" className="font-inter text-sm text-ss-mauve-bright">
          {state.message}
        </p>
      ) : null}
      {state.status === "notice" && state.message ? (
        <p aria-live="polite" className="font-inter text-sm text-ss-mint">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-3 font-sora font-bold text-ss-black shadow-cta transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-none"
      >
        {pending ? "Un instant…" : submitLabel}
      </button>
    </form>
  );
}
