"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Download, Undo2, X, XCircle } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { fmtDateTime, type ConsentRecord } from "@/lib/admin-data";
import { PURPOSES, STATUS_LABEL } from "@/lib/mock-data";
import { STATUS_BADGE } from "./theme";

/** Side panel built on <dialog>: focus trap, Esc to close and backdrop come from the browser. */
export function RecordDialog({
  record,
  onClose,
  onDownload,
}: {
  record: ConsentRecord | null;
  onClose: () => void;
  onDownload: (r: ConsentRecord) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (record && !d.open) d.showModal();
    if (!record && d.open) d.close();
  }, [record]);

  const rows: [string, React.ReactNode][] = record
    ? [
        ["Receipt ID", <span key="id" className="font-mono">{record.id}</span>],
        ["Phone", record.phone],
        ["Email", record.email],
        ["Channel", `${record.channel} · ${record.device}`],
        ["Notice version", record.noticeVersion],
      ]
    : [];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="record-dialog-title"
      className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-none w-full max-w-md overflow-y-auto bg-white p-0 shadow-lift backdrop:bg-brand-ink/40"
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself, outside the panel content) closes.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {record && (
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Consent record</p>
              <h2 id="record-dialog-title" className="mt-1 text-2xl">{record.name}</h2>
              <div className="mt-2">
                <Badge variant={STATUS_BADGE[record.status]} dot>{STATUS_LABEL[record.status]}</Badge>
              </div>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="rounded-lg p-2 text-brand-body hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              <X className="h-5 w-5" aria-hidden />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <dl className="mt-6 divide-y divide-brand-border rounded-xl border border-brand-border text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                <dt className="text-brand-body">{k}</dt>
                <dd className="text-right font-medium text-brand-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 text-sm">Purposes</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {record.purposes.map((p) => (
              <li key={p}><Badge variant="neutral">{PURPOSES[p].label}</Badge></li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm">History</h3>
          <ol className="mt-2 space-y-3 border-l-2 border-brand-border pl-4 text-sm">
            <li className="relative">
              <span className="absolute -left-[25px] top-0.5 rounded-full bg-white">
                {record.status === "denied" ? (
                  <XCircle className="h-4 w-4 text-[#B91C1C]" aria-hidden />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-[#166534]" aria-hidden />
                )}
              </span>
              <div className="font-medium text-brand-ink">{record.status === "denied" ? "Consent refused" : "Consent given"}</div>
              <div className="text-xs text-brand-body">{fmtDateTime(record.givenAt)}</div>
            </li>
            {record.withdrawnAt && (
              <li className="relative">
                <span className="absolute -left-[25px] top-0.5 rounded-full bg-white">
                  <Undo2 className="h-4 w-4 text-[#B45309]" aria-hidden />
                </span>
                <div className="font-medium text-brand-ink">Consent withdrawn by Data Principal</div>
                <div className="text-xs text-brand-body">{fmtDateTime(record.withdrawnAt)}</div>
              </li>
            )}
          </ol>

          <h3 className="mt-6 text-sm">Proof hash <span className="font-normal text-brand-body">(sample)</span></h3>
          <p className="mt-1 break-all rounded-lg bg-brand-tint p-3 font-mono text-[11px] leading-relaxed text-brand-ink">{record.proofHash}</p>

          <div className="mt-auto pt-6">
            <button type="button" onClick={() => onDownload(record)} className="btn-primary w-full">
              <Download className="h-4 w-4" aria-hidden /> Download receipt
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
