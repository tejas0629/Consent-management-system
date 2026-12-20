import { Users } from "lucide-react";
import { Badge, ScreenHeader } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { NOTICE_DIFF, NOTICE_VERSIONS, type DiffKind } from "@/lib/compliance-demo";

const MAX = Math.max(...NOTICE_VERSIONS.map((v) => v.principals));

/** Colour is never the only signal: each changed line carries a visible + / − marker and screen-reader text. */
const LINE: Record<DiffKind, { cls: string; mark: string; sr: string }> = {
  same: { cls: "text-brand-body", mark: " ", sr: "" },
  add: { cls: "bg-[#DCFCE7] text-[#166534]", mark: "+", sr: "Added: " },
  del: { cls: "bg-[#FEE2E2] text-[#B91C1C]", mark: "−", sr: "Removed: " },
};

function DiffColumn({ title, side }: { title: string; side: "before" | "after" }) {
  return (
    <div className="min-w-0">
      <div className="border-b border-brand-border px-3 py-2 text-xs font-semibold text-brand-ink">{title}</div>
      <ul className="py-1 font-mono text-[12px] leading-relaxed">
        {NOTICE_DIFF.map((row, i) => {
          const line = row[side];
          if (!line) return <li key={i} aria-hidden className="hidden px-3 py-1 sm:block">&nbsp;</li>;
          const s = LINE[line.kind];
          return (
            <li key={i} className={cn("flex gap-2 px-3 py-1", s.cls)}>
              <span aria-hidden className="w-3 shrink-0 select-none text-center font-bold">{s.mark}</span>
              <span className="min-w-0">
                {s.sr && <span className="sr-only">{s.sr}</span>}
                {line.text}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function VersionsScreen() {
  return (
    <div>
      <ScreenHeader title="Notice & Form Versions" caption="Every published notice is kept, so you can show exactly what each person agreed to." />
      <div className="grid gap-6 xl:grid-cols-[1fr_1.25fr] xl:items-start">
        <ol className="relative space-y-5 border-l-2 border-brand-border pl-6" aria-label="Notice versions, newest first">
          {NOTICE_VERSIONS.map((v) => (
            <li key={v.version} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-white ring-2",
                  v.current ? "bg-brand-primary ring-brand-primary" : "bg-brand-border ring-brand-border",
                )}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-base font-bold text-brand-ink">{v.version}</span>
                <span className="text-sm text-brand-body">{v.date}</span>
                {v.current && <Badge variant="accent">Current</Badge>}
              </div>
              <p className="mt-1 text-sm text-brand-ink">{v.change}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-brand-body">
                <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="whitespace-nowrap">{v.principals.toLocaleString("en-IN")} data principals</span>
                <span aria-hidden className="h-1.5 max-w-[120px] flex-1 overflow-hidden rounded-full bg-brand-tint">
                  <span className="block h-full rounded-full bg-brand-primary-2" style={{ width: `${(v.principals / MAX) * 100}%` }} />
                </span>
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="diff-title" className="min-w-0 rounded-2xl border border-brand-border">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border bg-brand-tint px-4 py-2.5">
            <h3 id="diff-title" className="text-sm">Compare v1.1 / v1.2</h3>
            <span className="font-mono text-[11px] text-brand-body">
              <span className="text-[#166534]">+ added</span> · <span className="text-[#B91C1C]">− removed</span>
            </span>
          </div>
          <div className="grid divide-y divide-brand-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <DiffColumn title="v1.1 · 4 May 2026" side="before" />
            <DiffColumn title="v1.2 · 2 Nov 2026" side="after" />
          </div>
        </section>
      </div>
    </div>
  );
}
