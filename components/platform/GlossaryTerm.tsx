"use client";

import { useId, useState } from "react";

/**
 * Terme de glossaire : bouton accessible (clavier) qui révèle sa définition.
 * La définition est dans le DOM et annoncée ; jamais réservée au survol.
 */
export function GlossaryTerm({
  term,
  definition,
}: {
  term: string;
  definition: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span className="inline">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="cursor-help border-b border-dashed border-ss-mauve/60 font-medium text-ss-mauve-bright focus-visible:outline-none"
      >
        {term}
      </button>
      <span
        id={id}
        role="note"
        hidden={!open}
        className="mt-1 block rounded-card border border-ss-mauve/20 bg-ss-plum/50 px-3 py-2 font-inter text-sm text-ss-ink"
      >
        {definition}
      </span>
    </span>
  );
}
