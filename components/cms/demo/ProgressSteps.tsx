"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import type { MsgId } from "@/lib/consent-i18n";
import { useT } from "./i18n";

export type StepId = "notice" | "details" | "consent" | "receipt" | "manage";

export const STEPS: { id: StepId; label: MsgId }[] = [
  { id: "notice", label: "step.notice" },
  { id: "details", label: "step.details" },
  { id: "consent", label: "step.consent" },
  { id: "receipt", label: "step.receipt" },
  { id: "manage", label: "step.manage" },
];

export function ProgressSteps({ current, done }: { current: StepId; done: Set<StepId> }) {
  const t = useT();
  const idx = STEPS.findIndex((s) => s.id === current);
  return (
    <nav aria-label={t("progress.label")} className="mb-6">
      {/* Mobile: compact text + bar */}
      <div className="sm:hidden">
        <div className="flex items-baseline justify-between text-xs font-semibold">
          <span className="text-brand-primary">{t("progress.stepOf", { n: idx + 1, total: STEPS.length })}</span>
          <span className="text-brand-ink">{t(STEPS[idx].label)}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-border" aria-hidden>
          <div className="h-full rounded-full bg-brand-gradient transition-all" style={{ width: `${((idx + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>
      {/* sm+: numbered steps */}
      <ol className="hidden items-center sm:flex">
        {STEPS.map((s, i) => {
          const isCurrent = s.id === current;
          const isDone = done.has(s.id) && !isCurrent;
          return (
            <li key={s.id} className="flex flex-1 items-center last:flex-none" aria-current={isCurrent ? "step" : undefined}>
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                    isCurrent && "bg-brand-gradient text-white shadow-soft",
                    isDone && "bg-brand-success text-white",
                    !isCurrent && !isDone && "border border-brand-border bg-white text-brand-body",
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : i + 1}
                </span>
                <span className={cn("whitespace-nowrap text-sm", isCurrent ? "font-semibold text-brand-ink" : "text-brand-body")}>
                  {t(s.label)}
                  {isDone && <span className="sr-only"> {t("progress.done")}</span>}
                </span>
              </span>
              {i < STEPS.length - 1 && <span className={cn("mx-3 h-0.5 flex-1 rounded", isDone ? "bg-brand-success" : "bg-brand-border")} aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
