"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** Accordion: each question is a <button> inside a heading; each answer is a labelled region. */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-white shadow-soft">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3 className="text-base sm:text-lg">
              <button
                type="button"
                id={`${uid}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-brand-ink hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary sm:px-6"
              >
                {it.q}
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-brand-body transition-transform", isOpen && "rotate-180")} aria-hidden />
              </button>
            </h3>
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} hidden={!isOpen} className="px-5 pb-5 text-brand-body sm:px-6">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
