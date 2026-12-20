"use client";

import { useId, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

/** Radio-group segmented control (arrow keys move the selection). */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  render?: (v: T) => React.ReactNode;
}) {
  const uid = useId();
  const onKey = (e: KeyboardEvent) => {
    const i = options.indexOf(value);
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = options[(i + d + options.length) % options.length];
    onChange(next);
    document.getElementById(`${uid}-${options.indexOf(next)}`)?.focus();
  };
  return (
    <div>
      <div id={`${uid}-label`} className="mb-1 text-xs font-semibold text-brand-ink">{label}</div>
      <div role="radiogroup" aria-labelledby={`${uid}-label`} onKeyDown={onKey} className="inline-flex flex-wrap gap-1 rounded-xl bg-brand-tint p-1">
        {options.map((o, i) => {
          const on = o === value;
          return (
            <button
              key={o}
              id={`${uid}-${i}`}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(o)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary",
                on ? "bg-white text-brand-primary shadow-soft" : "text-brand-body hover:text-brand-ink",
              )}
            >
              {render ? render(o) : o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
