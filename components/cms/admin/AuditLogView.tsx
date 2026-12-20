"use client";

import { FileDown, LogIn, PencilLine, Rocket, Undo2, type LucideIcon } from "lucide-react";
import { fmtDateTime, type AuditEntry } from "@/lib/admin-data";
import type { AuditKind } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const KIND: Record<AuditKind, { icon: LucideIcon; label: string; tone: string }> = {
  publish: { icon: Rocket, label: "Published", tone: "bg-brand-primary/10 text-brand-primary" },
  withdraw: { icon: Undo2, label: "Withdrawal", tone: "bg-brand-warn/10 text-[#B45309]" },
  export: { icon: FileDown, label: "Export", tone: "bg-brand-success/10 text-[#166534]" },
  edit: { icon: PencilLine, label: "Edit", tone: "bg-brand-accent/10 text-[#B0257F]" },
  login: { icon: LogIn, label: "Sign-in", tone: "bg-brand-tint text-brand-body" },
};

export function AuditLogView({ entries }: { entries: AuditEntry[] }) {
  return (
    <section aria-labelledby="audit-title" className="rounded-2xl border border-brand-border bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="audit-title" className="text-base">Audit history</h3>
        <span className="text-xs text-brand-body">{entries.length} entries · append-only</span>
      </div>
      <ol className="mt-4 divide-y divide-brand-border">
        {entries.map((e) => {
          const k = KIND[e.kind];
          const Icon = k.icon;
          return (
            <li key={e.id} className="flex items-start gap-3 py-3">
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", k.tone)}>
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-brand-ink">
                  <span className="sr-only">{k.label}: </span>
                  {e.action}
                </div>
                <div className="text-xs text-brand-body">{e.actor}</div>
              </div>
              <time dateTime={e.at.toISOString()} className="shrink-0 text-right text-xs text-brand-body">
                {fmtDateTime(e.at)}
              </time>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
