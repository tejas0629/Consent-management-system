"use client";

import { useId, useState } from "react";
import { FileDown, FileText, Info } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { filterRecords, perPurpose, type ConsentRecord, type RecordFilter } from "@/lib/admin-data";
import { STATUS_LABEL } from "@/lib/mock-data";
import { ChartFigure } from "./ChartFigure";
import { StackedBarsDrawing } from "./StaticCharts";
import { STATUS_FILL, STATUS_ORDER } from "./theme";

const RANGES = ["Last 7 days", "Last 30 days", "This quarter", "Custom"] as const;

export function ReportsView({
  records,
  filter,
  onExportCsv,
  onExportPdf,
}: {
  records: ConsentRecord[];
  filter: RecordFilter;
  onExportCsv: (rows: ConsentRecord[]) => void;
  onExportPdf: () => void;
}) {
  const uid = useId();
  const [range, setRange] = useState<(typeof RANGES)[number]>("Last 30 days");
  const data = perPurpose(records);
  const top = [...data].sort((a, b) => b.total - a.total)[0];
  const exportRows = filterRecords(records, filter);
  const filterLabel = [
    filter.status === "all" ? "all statuses" : STATUS_LABEL[filter.status].toLowerCase(),
    filter.query.trim() && `search “${filter.query.trim()}”`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-4">
      <fieldset className="rounded-2xl border border-brand-border bg-white p-4">
        <legend className="sr-only">Date range</legend>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-brand-ink" aria-hidden>Date range</span>
          <Badge variant="warn">UI preview — doesn’t filter the sample</Badge>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {RANGES.map((r) => (
            <label
              key={r}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 text-sm font-medium transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-primary",
                range === r ? "border-brand-primary bg-brand-primary text-white" : "border-brand-border text-brand-ink hover:border-brand-primary-2",
              )}
            >
              <input type="radio" name={`${uid}-range`} value={r} checked={range === r} onChange={() => setRange(r)} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <ChartFigure
          id="per-purpose"
          title="Consents per purpose"
          summary={`Most requested: ${top.fullLabel} (${top.total} records, ${top.granted} still granted).`}
          chart={
            <StackedBarsDrawing
              rows={data.map((d) => ({ label: d.purpose, values: { granted: d.granted, denied: d.denied, withdrawn: d.withdrawn } }))}
              keys={STATUS_ORDER.map((st) => ({ key: st, color: STATUS_FILL[st] }))}
            />
          }
        >
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-ink" aria-label="Legend">
            {STATUS_ORDER.map((s) => (
              <li key={s} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm" style={{ background: STATUS_FILL[s] }} aria-hidden />
                {STATUS_LABEL[s]}
              </li>
            ))}
          </ul>
          <details className="mt-2 text-xs">
            <summary className="cursor-pointer font-semibold text-brand-primary">Show data table</summary>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left">
                <caption className="sr-only">Records per purpose by current status</caption>
                <thead>
                  <tr className="text-brand-body">
                    <th scope="col" className="py-1 pr-2 font-medium">Purpose</th>
                    {STATUS_ORDER.map((s) => (
                      <th key={s} scope="col" className="py-1 pr-2 text-right font-medium">{STATUS_LABEL[s]}</th>
                    ))}
                    <th scope="col" className="py-1 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((d) => (
                    <tr key={d.purpose} className="border-t border-brand-border text-brand-ink">
                      <th scope="row" className="py-1 pr-2 font-normal">{d.fullLabel}</th>
                      {STATUS_ORDER.map((s) => (
                        <td key={s} className="py-1 pr-2 text-right tabular-nums">{d[s]}</td>
                      ))}
                      <td className="py-1 text-right font-semibold tabular-nums">{d.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </ChartFigure>

        <section aria-labelledby={`${uid}-export`} className="flex flex-col rounded-2xl border border-brand-border bg-white p-4 sm:p-5">
          <h3 id={`${uid}-export`} className="text-base">Export records</h3>
          <p className="mt-1 text-xs text-brand-body">
            Uses the filter from Consent Records: <span className="font-semibold text-brand-ink">{filterLabel}</span>.
          </p>
          <div className="mt-4 rounded-xl bg-brand-tint p-4 text-center">
            <div className="text-3xl font-bold text-brand-ink">{exportRows.length}</div>
            <div className="text-xs text-brand-body">records will be exported</div>
          </div>
          <div className="mt-4 grid gap-2">
            <button type="button" className="btn-primary" onClick={() => onExportCsv(exportRows)} disabled={!exportRows.length}>
              <FileDown className="h-4 w-4" aria-hidden /> Export CSV
            </button>
            <button type="button" className="btn-secondary" onClick={onExportPdf}>
              <FileText className="h-4 w-4" aria-hidden /> Export PDF
            </button>
          </div>
          <p className="mt-auto flex items-start gap-1.5 pt-4 text-[11px] text-brand-body">
            <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
            CSV is built in your browser. Nothing is sent anywhere.
          </p>
        </section>
      </div>
    </div>
  );
}
