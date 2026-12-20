// Derivations for the admin panel demo. Every number shown in the demo comes from CONSENT_SEEDS
// through these helpers, so the dashboard, charts, table and CSV can never disagree.
import {
  AUDIT_SEEDS,
  CONSENT_SEEDS,
  FORM_V2_DAYS_AGO,
  PURPOSES,
  PURPOSE_IDS,
  STATUS_LABEL,
  type AuditKind,
  type ConsentSeed,
  type ConsentStatus,
  type PurposeId,
} from "./mock-data";

export type ConsentRecord = Omit<ConsentSeed, "daysAgo" | "time" | "withdrawnDaysAgo" | "withdrawnTime"> & {
  givenAt: Date;
  withdrawnAt?: Date;
  /** Latest change: withdrawal time if withdrawn, else decision time. */
  updatedAt: Date;
  noticeVersion: "v1.0" | "v2.0";
  /** Sample proof hash — deterministic, not a real SHA-256 of anything. */
  proofHash: string;
};

export type AuditEntry = { id: string; kind: AuditKind; action: string; actor: string; at: Date };

function at(now: Date, daysAgo: number, hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  d.setHours(h, m, 0, 0);
  // A "today" time later than now would sit in the future; clamp it.
  return d > now ? new Date(now) : d;
}

/** Deterministic 64-hex-char pseudo hash for display only. */
export function sampleHash(input: string) {
  let out = "";
  let h = 0x811c9dc5;
  for (let round = 0; out.length < 64; round++) {
    for (const ch of `${input}#${round}`) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, "0");
  }
  return out.slice(0, 64);
}

export function buildRecords(now: Date): ConsentRecord[] {
  return CONSENT_SEEDS.map(({ daysAgo, time, withdrawnDaysAgo, withdrawnTime, ...rest }): ConsentRecord => {
    const givenAt = at(now, daysAgo, time);
    const withdrawnAt =
      withdrawnDaysAgo !== undefined && withdrawnTime ? at(now, withdrawnDaysAgo, withdrawnTime) : undefined;
    return {
      ...rest,
      givenAt,
      withdrawnAt,
      updatedAt: withdrawnAt ?? givenAt,
      noticeVersion: daysAgo < FORM_V2_DAYS_AGO ? "v2.0" : "v1.0",
      proofHash: sampleHash(rest.id),
    };
  }).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
}

export function buildAudit(now: Date): AuditEntry[] {
  const admin = AUDIT_SEEDS.map((s, i) => ({
    id: `A-${i}`,
    kind: s.kind,
    action: s.action,
    actor: s.actor,
    at: at(now, s.daysAgo, s.time),
  }));
  const withdrawals = CONSENT_SEEDS.filter((s) => s.withdrawnDaysAgo !== undefined && s.withdrawnTime).map((s) => ({
    id: `W-${s.id}`,
    kind: "withdraw" as const,
    action: `${s.name} withdrew consent (${s.id})`,
    actor: `${s.name} · Data Principal`,
    at: at(now, s.withdrawnDaysAgo!, s.withdrawnTime!),
  }));
  return [...admin, ...withdrawals].sort((a, b) => b.at.getTime() - a.at.getTime());
}

export type StatusCounts = Record<ConsentStatus, number> & { total: number };

export function statusCounts(records: ConsentRecord[]): StatusCounts {
  const c = { granted: 0, denied: 0, withdrawn: 0, total: records.length };
  for (const r of records) c[r.status]++;
  return c;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Per day for the last 7 days (oldest first): consents given (incl. later withdrawn) and withdrawals. */
export function lastSevenDays(records: ConsentRecord[], now: Date) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now);
    day.setDate(day.getDate() - (6 - i));
    const key = dayKey(day);
    return {
      day: i === 6 ? "Today" : day.toLocaleDateString("en-IN", { weekday: "short" }),
      date: day.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      given: records.filter((r) => r.status !== "denied" && dayKey(r.givenAt) === key).length,
      withdrawn: records.filter((r) => r.withdrawnAt && dayKey(r.withdrawnAt) === key).length,
    };
  });
}

/** For each purpose: how many records include it, split by the record's current status. */
export function perPurpose(records: ConsentRecord[]) {
  return PURPOSE_IDS.map((p) => {
    const rows = records.filter((r) => r.purposes.includes(p));
    return {
      purpose: PURPOSES[p].short,
      fullLabel: PURPOSES[p].label,
      granted: rows.filter((r) => r.status === "granted").length,
      denied: rows.filter((r) => r.status === "denied").length,
      withdrawn: rows.filter((r) => r.status === "withdrawn").length,
      total: rows.length,
    };
  });
}

export type RecordFilter = { query: string; status: ConsentStatus | "all" };

export function filterRecords(records: ConsentRecord[], { query, status }: RecordFilter) {
  const q = query.trim().toLowerCase();
  return records.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (!q) return true;
    const hay = [r.name, r.phone, r.email, r.id, ...r.purposes.map((p) => PURPOSES[p].label)].join(" ").toLowerCase();
    return hay.includes(q);
  });
}

/* Formatting */

export const fmtDateTime = (d: Date) =>
  d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });

export const fmtDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

/* Exports */

function csvCell(value: string) {
  // Neutralise spreadsheet formulas, then quote.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function recordsToCsv(records: ConsentRecord[]) {
  const header = ["Receipt ID", "Name", "Phone (masked)", "Email (masked)", "Purposes", "Status", "Consent time", "Withdrawn time", "Notice version", "Channel", "Device", "Proof hash (sample)"];
  const rows = records.map((r) => [
    r.id,
    r.name,
    r.phone,
    r.email,
    r.purposes.map((p) => PURPOSES[p].label).join("; "),
    STATUS_LABEL[r.status],
    r.givenAt.toISOString(),
    r.withdrawnAt?.toISOString() ?? "",
    r.noticeVersion,
    r.channel,
    r.device,
    r.proofHash,
  ]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function receiptText(r: ConsentRecord) {
  const lines = [
    "CONSENT RECEIPT — SAMPLE (Bandiz CMS demo, not a real record)",
    "=".repeat(60),
    `Receipt ID       ${r.id}`,
    `Data Principal   ${r.name}`,
    `Contact          ${r.phone} · ${r.email}`,
    `Status           ${STATUS_LABEL[r.status]}`,
    `Consent time     ${fmtDateTime(r.givenAt)}`,
    ...(r.withdrawnAt ? [`Withdrawn time   ${fmtDateTime(r.withdrawnAt)}`] : []),
    `Notice version   ${r.noticeVersion}`,
    `Channel          ${r.channel} (${r.device})`,
    "",
    "Purposes",
    ...r.purposes.map((p) => `  - ${PURPOSES[p].label}`),
    "",
    `Proof hash       ${r.proofHash}`,
    "",
    "Withdraw any time: bandiztechnoz.com/consent-management/demo",
  ];
  return lines.join("\n");
}

/** Trigger a client-side file download. */
export function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
