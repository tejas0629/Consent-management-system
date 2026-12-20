import { Lock } from "lucide-react";
import { cn } from "@/lib/cn";

type BrowserMockProps = {
  url?: string;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
};

export function BrowserMock({ url = "bandiztechnoz.com", className, bodyClassName, children }: BrowserMockProps) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-brand-border bg-white shadow-lift", className)}>
      <div className="flex items-center gap-3 border-b border-brand-border bg-brand-tint px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-brand-danger/60" />
          <span className="h-3 w-3 rounded-full bg-brand-warn/60" />
          <span className="h-3 w-3 rounded-full bg-brand-success/60" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs text-brand-body">
          <Lock className="h-3 w-3 shrink-0 text-brand-success" aria-hidden />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </div>
  );
}
