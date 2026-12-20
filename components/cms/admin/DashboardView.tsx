"use client";

import { StatTile } from "@/components/cms/ui";
import { lastSevenDays, statusCounts, type ConsentRecord } from "@/lib/admin-data";
import { STATUS_LABEL } from "@/lib/mock-data";
import { ChartFigure } from "./ChartFigure";
import { DonutDrawing, LineDrawing } from "./StaticCharts";
import { STATUS_FILL, STATUS_ORDER } from "./theme";

const pct = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);

export function DashboardView({ records, now, compact = false }: { records: ConsentRecord[]; now: Date; compact?: boolean }) {
  const counts = statusCounts(records);
  const week = lastSevenDays(records, now);
  const given7 = week.reduce((s, d) => s + d.given, 0);
  const withdrawn7 = week.reduce((s, d) => s + d.withdrawn, 0);
  const peak = week.reduce((a, b) => (b.given > a.given ? b : a), week[0]);
  const donut = STATUS_ORDER.map((s) => ({ key: s, name: STATUS_LABEL[s], value: counts[s] }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile value={counts.total} label="Total consents" tone="ink" className="p-4 shadow-none" />
        <StatTile value={counts.granted} label="Granted" tone="success" className="p-4 shadow-none" />
        <StatTile value={counts.denied} label="Denied" tone="danger" className="p-4 shadow-none" />
        <StatTile value={counts.withdrawn} label="Withdrawn" tone="warn" className="p-4 shadow-none" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.4fr]">
        <ChartFigure
          id="status-split"
          title="Consent status split"
          summary={`${counts.granted} granted, ${counts.denied} denied, ${counts.withdrawn} withdrawn of ${counts.total}.`}
          chart={
            <DonutDrawing
              total={counts.total}
              segments={donut.map((d) => ({ key: d.key, value: d.value, color: STATUS_FILL[d.key] }))}
            />
          }
        >
          {/* Legend doubles as the data table */}
          <table className="mt-3 w-full text-sm">
            <caption className="sr-only">Consent status counts</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Status</th>
                <th scope="col">Records</th>
                <th scope="col">Share</th>
              </tr>
            </thead>
            <tbody>
              {donut.map((d) => (
                <tr key={d.key} className="border-t border-brand-border first:border-t-0">
                  <th scope="row" className="py-1.5 text-left font-medium text-brand-ink">
                    <span className="mr-2 inline-block h-3 w-3 rounded-sm align-[-1px]" style={{ background: STATUS_FILL[d.key] }} aria-hidden />
                    {d.name}
                  </th>
                  <td className="py-1.5 text-right tabular-nums text-brand-ink">{d.value}</td>
                  <td className="w-14 py-1.5 text-right tabular-nums text-brand-body">{pct(d.value, counts.total)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ChartFigure>

        <ChartFigure
          id="last-7-days"
          title="Consents, last 7 days"
          summary={`${given7} consents given and ${withdrawn7} withdrawn this week. Busiest day: ${peak.day} (${peak.given}).`}
          chart={
            <LineDrawing
              labels={week.map((d) => d.day)}
              series={[
                { key: "given", values: week.map((d) => d.given), color: "#6D28D9" },
                { key: "withdrawn", values: week.map((d) => d.withdrawn), color: "#B45309", dashed: true, hollow: true },
              ]}
            />
          }
        >
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-brand-ink" aria-label="Legend">
            <li className="flex items-center gap-2">
              <svg width="22" height="8" aria-hidden><line x1="0" y1="4" x2="22" y2="4" stroke="#6D28D9" strokeWidth="3" /></svg>
              Consents given (solid)
            </li>
            <li className="flex items-center gap-2">
              <svg width="22" height="8" aria-hidden><line x1="0" y1="4" x2="22" y2="4" stroke="#B45309" strokeWidth="2" strokeDasharray="6 4" /></svg>
              Withdrawals (dashed)
            </li>
          </ul>
          {!compact && (
            <details className="mt-2 text-xs">
              <summary className="cursor-pointer font-semibold text-brand-primary">Show data table</summary>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-left">
                  <caption className="sr-only">Consents given and withdrawn per day, last 7 days</caption>
                  <thead>
                    <tr className="text-brand-body">
                      <th scope="col" className="py-1 pr-2 font-medium">Day</th>
                      <th scope="col" className="py-1 pr-2 text-right font-medium">Given</th>
                      <th scope="col" className="py-1 text-right font-medium">Withdrawn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {week.map((d) => (
                      <tr key={d.date} className="border-t border-brand-border text-brand-ink">
                        <th scope="row" className="py-1 pr-2 font-normal">{d.day} · {d.date}</th>
                        <td className="py-1 pr-2 text-right tabular-nums">{d.given}</td>
                        <td className="py-1 text-right tabular-nums">{d.withdrawn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}
        </ChartFigure>
      </div>
    </div>
  );
}
