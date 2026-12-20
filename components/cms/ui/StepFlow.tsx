import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export type Step = {
  title: string;
  text?: string;
  icon?: LucideIcon;
};

/**
 * Numbered steps joined by a line. Vertical on mobile, horizontal from `md` up.
 * Each step draws the connector to the next one, so the markup stays a plain <ol>/<li>.
 */
export function StepFlow({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn("grid gap-8 md:auto-cols-fr md:grid-flow-col md:gap-6", className)}>
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isLast = i === steps.length - 1;
        return (
          <li key={step.title} className="relative">
            <Reveal
              delay={i * 0.08}
              y={16}
              className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              {!isLast && (
                <>
                  {/* mobile: down to the next circle (gap-8 = 2rem) */}
                  <span
                    aria-hidden
                    className="absolute left-6 top-12 h-[calc(100%-3rem+2rem)] w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-primary to-brand-primary-2/40 md:hidden"
                  />
                  {/* md+: across to the next circle (gap-6 = 1.5rem) */}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-6 hidden h-0.5 w-[calc(100%+1.5rem)] bg-gradient-to-r from-brand-primary to-brand-primary-2/40 md:block"
                  />
                </>
              )}
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-soft ring-4 ring-white">
                {Icon ? <Icon className="h-5 w-5" aria-hidden /> : <span className="font-bold">{i + 1}</span>}
              </span>
              <div className="pt-1 md:pt-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Step {i + 1}</div>
                <h3 className="mt-0.5 text-base sm:text-lg">{step.title}</h3>
                {step.text && <p className="mt-1 text-sm text-brand-body">{step.text}</p>}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
