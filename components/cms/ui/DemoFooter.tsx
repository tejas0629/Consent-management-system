import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";

/** Footer line on every demo and walkthrough page. `extra` adds page-specific detail. */
export function DemoFooter({ extra, className }: { extra?: string; className?: string }) {
  return (
    <footer className={cn("no-print mt-10 border-t border-brand-border pt-5 text-center text-sm text-brand-body", className)}>
      <p className="inline-flex items-start justify-center gap-2">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
        <span>
          <strong className="font-semibold text-brand-ink">Demo only — no real data is stored or sent.</strong>
          {extra && <> {extra}</>}
        </span>
      </p>
    </footer>
  );
}
