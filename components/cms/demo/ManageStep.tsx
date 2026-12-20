"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AlertCircle, AlertTriangle, Download, Loader2, RotateCcw, Search, ShieldCheck, Undo2 } from "lucide-react";
import { Badge } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { DEMO_PURPOSES, PURPOSE_BY_KEY, type PurposeKey } from "@/lib/consent-demo";
import { findConsents, withdrawConsent, type ConsentEvent, type ConsentRecord } from "@/lib/cms-store";
import { PurposeChips } from "./PurposeChips";
import { fmtStamp } from "./ReceiptStep";
import { StepHeading } from "./StepHeading";
import { Switch } from "./Switch";

const STATUS: Record<ConsentRecord["status"], { label: string; variant: "success" | "danger" | "warn" }> = {
  granted: { label: "Granted", variant: "success" },
  denied: { label: "Denied", variant: "danger" },
  withdrawn: { label: "Withdrawn", variant: "warn" },
};

type Pending = { which: PurposeKey[] | "all" } | null;

export function ManageStep({
  initialQuery,
  onChanged,
  onRestart,
}: {
  /** Consent ID handed over from the receipt; looked up straight away. */
  initialQuery?: string;
  onChanged: () => void;
  onRestart: () => void;
}) {
  const uid = useId();
  const [query, setQuery] = useState(initialQuery ?? "");
  const [results, setResults] = useState<ConsentRecord[] | null>(null);
  const [record, setRecord] = useState<ConsentRecord | null>(null);
  const [off, setOff] = useState<Set<PurposeKey>>(new Set());
  const [pending, setPending] = useState<Pending>(null);
  const [done, setDone] = useState<{ record: ConsentRecord; event: ConsentEvent } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const focusLater = (id: string) => setTimeout(() => document.getElementById(id)?.focus(), 0);

  const lookup = async (q: string) => {
    setError(null);
    setDone(null);
    setPending(null);
    const found = await findConsents(q);
    setResults(found);
    if (found.length === 1) open(found[0]);
    else {
      setRecord(null);
      if (!found.length) setError("No consent found for that ID or mobile number in this browser.");
      focusLater(found.length ? `${uid}-results` : `${uid}-q`);
    }
  };

  const open = (r: ConsentRecord) => {
    setRecord(r);
    setOff(new Set());
    focusLater(`${uid}-record`);
  };

  useEffect(() => {
    if (initialQuery) void lookup(initialQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once for the handed-over ID
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Enter your consent ID or mobile number.");
      document.getElementById(`${uid}-q`)?.focus();
      return;
    }
    void lookup(query);
  };

  const confirm = async () => {
    if (!record || !pending) return;
    setBusy(true);
    try {
      const res = await withdrawConsent(record.id, pending.which);
      setDone(res);
      setRecord(res.record);
      setPending(null);
      setOff(new Set());
      onChanged();
      focusLater(`${uid}-done`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const active = record ? DEMO_PURPOSES.filter((p) => record.purposes[p.key].granted) : [];
  const pendingList = pending ? (pending.which === "all" ? active.map((p) => p.key) : pending.which) : [];

  return (
    <div>
      <div className="no-print">
        <StepHeading sub="Look up your consent, switch off what you no longer want, or withdraw everything.">Manage my consent</StepHeading>

        <form onSubmit={submit} noValidate className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor={`${uid}-q`} className="text-sm font-semibold text-brand-ink">Consent ID or mobile number</label>
            <input
              id={`${uid}-q`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={!!error && !record ? true : undefined}
              aria-describedby={error && !record ? `${uid}-q-error` : `${uid}-q-hint`}
              className="mt-1 w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 font-mono text-sm text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            <p id={`${uid}-q-hint`} className="mt-1 text-xs text-brand-body">Looks only in this browser’s demo records.</p>
          </div>
          <button type="submit" className="btn-primary sm:mb-5">
            <Search className="h-4 w-4" aria-hidden /> Find
          </button>
        </form>
        {error && !record && (
          <p id={`${uid}-q-error`} role="alert" className="mt-2 flex items-center gap-1 text-sm font-medium text-[#B91C1C]">
            <AlertCircle className="h-4 w-4" aria-hidden /> {error}
          </p>
        )}

        {results && results.length > 1 && !record && (
          <div id={`${uid}-results`} tabIndex={-1} className="mt-4 focus:outline-none">
            <p className="text-sm font-semibold text-brand-ink">{results.length} consents for this number — pick one</p>
            <ul className="mt-2 space-y-2">
              {results.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => open(r)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-brand-border bg-white px-4 py-3 text-left hover:border-brand-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                  >
                    <span>
                      <span className="block font-mono text-sm font-semibold text-brand-ink">{r.id}</span>
                      <span className="text-xs text-brand-body">{fmtStamp(r.createdAt)}</span>
                    </span>
                    <Badge variant={STATUS[r.status].variant} dot>{STATUS[r.status].label}</Badge>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {record && !done && (
        <section
          id={`${uid}-record`}
          tabIndex={-1}
          aria-labelledby={`${uid}-record-title`}
          className="no-print mt-6 rounded-2xl border border-brand-border bg-white p-4 focus:outline-none sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 id={`${uid}-record-title`} className="font-mono text-base">{record.id}</h3>
              <p className="text-xs text-brand-body">
                {record.patient.name} · given {fmtStamp(record.createdAt)}
                {record.updatedAt !== record.createdAt && <> · updated {fmtStamp(record.updatedAt)}</>}
              </p>
            </div>
            <Badge variant={STATUS[record.status].variant} dot>{STATUS[record.status].label}</Badge>
          </div>

          {record.status !== "granted" ? (
            <div className="mt-4 space-y-4">
              <PurposeChips purposes={record.purposes} />
              <p className="rounded-xl bg-brand-tint p-3 text-sm text-brand-ink">
                {record.status === "denied"
                  ? "You declined all purposes, so there is nothing to withdraw. To give consent, start a new registration."
                  : "Everything is withdrawn. We stop processing for these purposes; records the law requires us to keep are retained."}
              </p>
              <button type="button" className="btn-secondary" onClick={onRestart}>
                <RotateCcw className="h-4 w-4" aria-hidden /> Start a new registration
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-brand-border rounded-xl border border-brand-border">
                {DEMO_PURPOSES.map((p) => {
                  const st = record.purposes[p.key];
                  const on = st.granted && !off.has(p.key);
                  const labelId = `${uid}-m-${p.key}`;
                  return (
                    <li key={p.key} className="flex items-center gap-3 px-3 py-3">
                      <div className="min-w-0 flex-1">
                        <span id={labelId} className="text-sm font-semibold text-brand-ink">{p.label}</span>
                        <p id={`${labelId}-d`} className="text-xs text-brand-body">
                          {!st.granted
                            ? st.withdrawnAt
                              ? `Withdrawn ${fmtStamp(st.withdrawnAt)}`
                              : "Not given"
                            : p.required
                              ? "Required — use Withdraw everything to stop it"
                              : off.has(p.key)
                                ? "Will be withdrawn"
                                : "Given"}
                        </p>
                      </div>
                      {st.granted ? (
                        <Switch
                          checked={on}
                          locked={p.required}
                          labelledBy={labelId}
                          describedBy={`${labelId}-d`}
                          onChange={(v) => {
                            const next = new Set(off);
                            if (v) next.delete(p.key);
                            else next.add(p.key);
                            setOff(next);
                            setPending(null);
                          }}
                        />
                      ) : (
                        <Badge variant="neutral">Off</Badge>
                      )}
                    </li>
                  );
                })}
              </ul>

              {!pending ? (
                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
                  <button
                    type="button"
                    className="btn-secondary border-brand-danger/30 text-[#B91C1C] hover:border-brand-danger hover:text-[#B91C1C]"
                    onClick={() => {
                      setPending({ which: "all" });
                      focusLater(`${uid}-confirm`);
                    }}
                  >
                    <Undo2 className="h-4 w-4" aria-hidden /> Withdraw everything
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={off.size === 0}
                    onClick={() => {
                      setPending({ which: [...off] });
                      focusLater(`${uid}-confirm`);
                    }}
                  >
                    Save changes{off.size ? ` (${off.size})` : ""}
                  </button>
                </div>
              ) : (
                <div
                  id={`${uid}-confirm`}
                  tabIndex={-1}
                  role="group"
                  aria-labelledby={`${uid}-confirm-title`}
                  className="mt-4 rounded-xl border-2 border-brand-warn/50 bg-brand-warn/5 p-4 focus:outline-none"
                >
                  <p id={`${uid}-confirm-title`} className="flex items-center gap-2 font-semibold text-brand-ink">
                    <AlertTriangle className="h-4 w-4 text-[#B45309]" aria-hidden />
                    {pending.which === "all" ? "Withdraw all consent?" : `Withdraw ${pendingList.length} purpose${pendingList.length > 1 ? "s" : ""}?`}
                  </p>
                  <ul className="mt-2 list-inside list-disc text-sm text-brand-ink">
                    {pendingList.map((k) => (
                      <li key={k}>{PURPOSE_BY_KEY[k].label}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-brand-body">
                    {pending.which === "all"
                      ? "Takes effect now. Without treatment consent the hospital can’t register you for care."
                      : "Takes effect now. Everything else stays as it is."}
                  </p>
                  {error && <p role="alert" className="mt-2 text-sm font-medium text-[#B91C1C]">{error}</p>}
                  <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" className="btn-secondary" onClick={() => setPending(null)} disabled={busy}>
                      Cancel
                    </button>
                    <button type="button" className="btn-primary bg-[#B91C1C] hover:bg-brand-danger" onClick={confirm} disabled={busy}>
                      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Confirm withdrawal
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {done && <WithdrawalReceipt id={`${uid}-done`} record={done.record} event={done.event} onAgain={() => setDone(null)} />}
    </div>
  );
}

function WithdrawalReceipt({
  id,
  record,
  event,
  onAgain,
}: {
  id: string;
  record: ConsentRecord;
  event: ConsentEvent;
  onAgain: () => void;
}) {
  const all = event.action === "withdrawn";
  return (
    <div className="mt-6">
      <article
        id={id}
        tabIndex={-1}
        aria-labelledby={`${id}-title`}
        className="print-receipt overflow-hidden rounded-2xl border border-brand-border bg-white shadow-soft focus:outline-none"
      >
        <header className="flex items-center gap-2 bg-brand-ink px-5 py-4 text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden />
          <h3 id={`${id}-title`} className="text-lg text-white">Withdrawal receipt</h3>
        </header>
        <div className="space-y-4 p-5">
          <dl className="divide-y divide-brand-border rounded-xl border border-brand-border text-sm">
            {(
              [
                ["Consent ID", <span key="i" className="font-mono font-semibold">{record.id}</span>],
                ["Withdrawn at", fmtStamp(event.at)],
                ["Patient", record.patient.name],
                ["Data Fiduciary", record.fiduciary],
                ["Status now", <Badge key="s" variant={STATUS[record.status].variant} dot>{STATUS[record.status].label}</Badge>],
              ] as [string, React.ReactNode][]
            ).map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-brand-body">{k}</dt>
                <dd className="text-brand-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h4 className="text-xs font-semibold text-brand-body">{all ? "Withdrawn (everything)" : "Withdrawn"}</h4>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {event.purposes.map((k) => (
                <li key={k} className="rounded-full bg-brand-warn/10 px-2.5 py-1 text-xs font-semibold text-[#B45309] ring-1 ring-inset ring-brand-warn/25">
                  {PURPOSE_BY_KEY[k].label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-1.5 text-xs font-semibold text-brand-body">Your consent now</h4>
            <PurposeChips purposes={record.purposes} />
          </div>
          <p className="text-xs text-brand-body">
            We stop processing for withdrawn purposes. Records the law requires us to keep are retained.
          </p>
          <div className="rounded-xl bg-brand-tint p-3">
            <div className="text-xs font-semibold text-brand-body">Signature · SHA-256, illustrative</div>
            <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-brand-ink">{event.signature}</p>
          </div>
        </div>
      </article>
      <div className={cn("no-print mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between")}>
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          <Download className="h-4 w-4" aria-hidden /> Download withdrawal receipt
        </button>
        {!all && (
          <button type="button" className="btn-secondary" onClick={onAgain}>
            Make another change
          </button>
        )}
      </div>
    </div>
  );
}
