"use client";

import { useRef, type KeyboardEvent } from "react";
import { Languages } from "lucide-react";
import { cn } from "@/lib/cn";
import { LANGS, translate, type Lang } from "@/lib/consent-i18n";
import { useT } from "./i18n";

/** Segmented English | हिन्दी control. A radio group: arrow keys move and select. */
export function LanguageSwitch({ value, onChange }: { value: Lang; onChange: (l: Lang) => void }) {
  const t = useT();
  const refs = useRef<Partial<Record<Lang, HTMLButtonElement | null>>>({});
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = LANGS[(LANGS.indexOf(value) + d + LANGS.length) % LANGS.length];
    onChange(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="no-print flex items-center gap-1.5">
      <Languages className="h-4 w-4 text-brand-body" aria-hidden />
      <div role="radiogroup" aria-label={t("lang.label")} onKeyDown={onKey} className="inline-flex rounded-xl bg-brand-tint p-1 ring-1 ring-inset ring-brand-border">
        {LANGS.map((l) => {
          const on = l === value;
          return (
            <button
              key={l}
              ref={(el) => {
                refs.current[l] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              lang={l}
              onClick={() => onChange(l)}
              className={cn(
                "rounded-lg px-3 py-1 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-primary",
                on ? "bg-white text-brand-primary shadow-soft" : "text-brand-body hover:text-brand-ink",
              )}
            >
              {/* Each option is shown in its own language, whatever the page language is. */}
              {translate(l, "lang.name")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
