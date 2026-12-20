"use client";

import { useId, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Eye, Search } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { filterRecords, fmtDateTime, type ConsentRecord, type RecordFilter } from "@/lib/admin-data";
import { PURPOSES, STATUS_LABEL, type ConsentStatus } from "@/lib/mock-data";
import { STATUS_BADGE, STATUS_ORDER } from "./theme";

const PAGE_SIZE = 10;

export function RecordsView({
  records,
  filter,
  onFilterChange,
  onView,
  onDownload,
}: {
  records: ConsentRecord[];
  filter: RecordFilter;
  onFilterChange: (f: RecordFilter) => void;
  onView: (r: ConsentRecord) => void;
  onDownload: (r: ConsentRecord) => void;
}) {
  const uid = useId();
  const [page, setPage] = useState(1);
  const rows = filterRecords(records, filter);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = rows.length ? (current - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(current * PAGE_SIZE, rows.length);

  const setFilter = (patch: Partial<RecordFilter>) => {
    onFilterChange({ ...filter, ...patch });
    setPage(1);
  };

  const actionBtn =
    "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary";

  const actions = (r: ConsentRecord) => (
    <div className="flex gap-1">
      <button type="button" className={actionBtn} onClick={() => onView(r)}>
        <Eye className="h-3.5 w-3.5" aria-hidden /> View<span className="sr-only"> record for {r.name}</span>
      </button>
      <button type="button" className={actionBtn} onClick={() => onDownload(r)}>
        <Download className="h-3.5 w-3.5" aria-hidden /> Receipt<span className="sr-only"> for {r.name}</span>
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={`${uid}-q`} className="text-xs font-semibold text-brand-ink">Search</label>
          <div className="relative mt-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-body" aria-hidden />
            <input
              id={`${uid}-q`}
              type="search"
              value={filter.query}
              onChange={(e) => setFilter({ query: e.target.value })}
              placeholder="Name, contact, purpose or receipt ID"
              className="w-full rounded-xl border border-brand-border bg-white py-2 pl-9 pr-3 text-sm text-brand-ink placeholder:text-brand-body/70 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`${uid}-s`} className="text-xs font-semibold text-brand-ink">Status</label>
          <select
            id={`${uid}-s`}
            value={filter.status}
            onChange={(e) => setFilter({ status: e.target.value as ConsentStatus | "all" })}
            className="mt-1 block w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-sm text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 sm:w-44"
          >
            <option value="all">All statuses</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs text-brand-body" aria-live="polite">
        {rows.length ? `Showing ${from}–${to} of ${rows.length} records` : "No records match."}
        {rows.length !== records.length && ` (filtered from ${records.length})`}
      </p>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-brand-border md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Consent records, sorted by latest change</caption>
          <thead className="bg-brand-tint text-xs text-brand-body">
            <tr>
              {["Name", "Contact", "Purposes", "Status", "Timestamp", "Notice", "Actions"].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-3 py-2.5 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border bg-white">
            {visible.map((r) => (
              <tr key={r.id} className="align-top hover:bg-brand-tint/40">
                <th scope="row" className="px-3 py-3 font-semibold text-brand-ink">
                  {r.name}
                  <div className="font-mono text-[11px] font-normal text-brand-body">{r.id}</div>
                </th>
                <td className="whitespace-nowrap px-3 py-3 text-xs text-brand-body">
                  {r.phone}
                  <div>{r.email}</div>
                </td>
                <td className="px-3 py-3">
                  <div className="flex max-w-[220px] flex-wrap gap-1">
                    {r.purposes.map((p) => (
                      <Badge key={p} variant="neutral">{PURPOSES[p].short}</Badge>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <Badge variant={STATUS_BADGE[r.status]} dot>{STATUS_LABEL[r.status]}</Badge>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-xs text-brand-body">{fmtDateTime(r.updatedAt)}</td>
                <td className="px-3 py-3 text-xs text-brand-body">{r.noticeVersion}</td>
                <td className="px-3 py-2">{actions(r)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {visible.map((r) => (
          <li key={r.id} className="rounded-2xl border border-brand-border bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-brand-ink">{r.name}</div>
                <div className="text-xs text-brand-body">{r.phone} · {r.email}</div>
              </div>
              <Badge variant={STATUS_BADGE[r.status]} dot>{STATUS_LABEL[r.status]}</Badge>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {r.purposes.map((p) => (
                <Badge key={p} variant="neutral">{PURPOSES[p].short}</Badge>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-brand-body">
              <span>{fmtDateTime(r.updatedAt)} · {r.noticeVersion}</span>
            </div>
            <div className="mt-2 border-t border-brand-border pt-2">{actions(r)}</div>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav aria-label="Records pages" className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setPage(current - 1)}
            disabled={current === 1}
            className="btn-secondary px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden /> Previous
          </button>
          <span className="text-xs text-brand-body">Page {current} of {pages}</span>
          <button
            type="button"
            onClick={() => setPage(current + 1)}
            disabled={current === pages}
            className="btn-secondary px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </nav>
      )}
    </div>
  );
}
