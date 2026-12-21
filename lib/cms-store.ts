// The ONLY module that reads or writes localStorage (enforced by ESLint).
// Every function is async and returns plain data, so a real consent API can replace this file
// without touching the UI. Nothing here makes a network request.

import { DEMO_PURPOSES, HOSPITAL, NOTICE_VERSION, normaliseMobile, type PurposeKey } from "./consent-demo";
import { isLang, type ErrorCode, type Lang } from "./consent-i18n";

const STORAGE_KEY = "bandiz-cms-demo:v1";
/** UI preference, kept apart from consent records so "Reset demo data" doesn't flip the language. */
const LANG_KEY = "bandiz-cms-demo:lang";

/** Errors carry a code, not display text; the UI translates the code into the visitor's language. */
export class StoreError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "StoreError";
  }
}

export type ConsentStatus = "granted" | "denied" | "withdrawn";

export type PurposeState = { granted: boolean; withdrawnAt?: string };

export type ConsentEvent = {
  at: string;
  action: "granted" | "denied" | "purposes-withdrawn" | "withdrawn";
  purposes: PurposeKey[];
  signature: string;
};

/**
 * What we keep. Data minimisation: only what the receipt and the "manage my consent" lookup need.
 * Address, age and reason for visit are used for registration and never stored here.
 */
export type ConsentRecord = {
  id: string;
  status: ConsentStatus;
  createdAt: string;
  updatedAt: string;
  noticeVersion: string;
  fiduciary: string;
  patient: { name: string; mobile: string; email: string; guardian?: string };
  purposes: Record<PurposeKey, PurposeState>;
  signature: string;
  history: ConsentEvent[];
};

export type NewConsent = {
  patient: ConsentRecord["patient"];
  /** Purposes the person said yes to. Empty with decision "denied" = Reject All. */
  granted: PurposeKey[];
  decision: "granted" | "denied";
};

/* ---------------- storage ---------------- */

function readAll(): ConsentRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isRecord) : [];
  } catch {
    return []; // corrupt JSON or storage blocked (private mode): behave as empty
  }
}

function writeAll(records: ConsentRecord[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    throw new StoreError("storageBlocked", "localStorage is blocked");
  }
}

function isRecord(x: unknown): x is ConsentRecord {
  const r = x as ConsentRecord;
  return !!r && typeof r.id === "string" && typeof r.status === "string" && !!r.patient && !!r.purposes && Array.isArray(r.history);
}

/* ---------------- ids & signatures ---------------- */

const ID_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I

function newId(existing: Set<string>) {
  for (;;) {
    const bytes = crypto.getRandomValues(new Uint8Array(6));
    const tail = Array.from(bytes, (b) => ID_ALPHABET[b % ID_ALPHABET.length]).join("");
    const id = `BZ-CNS-${new Date().getFullYear()}-${tail}`;
    if (!existing.has(id)) return id;
  }
}

/** Illustrative signature: SHA-256 of the record's key facts, computed locally. */
async function sign(parts: (string | number)[]) {
  const text = parts.join("|");
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Fallback for non-secure contexts: FNV-1a rounds, still deterministic.
  let out = "";
  let h = 0x811c9dc5;
  for (let round = 0; out.length < 64; round++) {
    for (const ch of `${text}#${round}`) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
    out += h.toString(16).padStart(8, "0");
  }
  return out.slice(0, 64);
}

const purposeFingerprint = (p: Record<PurposeKey, PurposeState>) =>
  DEMO_PURPOSES.map(({ key }) => `${key}=${p[key].granted ? 1 : 0}`).join(",");

/* ---------------- public API ---------------- */

export async function createConsent(input: NewConsent): Promise<ConsentRecord> {
  const all = readAll();
  const now = new Date().toISOString();
  const id = newId(new Set(all.map((r) => r.id)));
  const purposes = Object.fromEntries(
    DEMO_PURPOSES.map(({ key }) => [key, { granted: input.decision === "granted" && input.granted.includes(key) }]),
  ) as Record<PurposeKey, PurposeState>;
  const signature = await sign([id, now, NOTICE_VERSION, HOSPITAL.fiduciary, input.patient.name, purposeFingerprint(purposes)]);
  const record: ConsentRecord = {
    id,
    status: input.decision,
    createdAt: now,
    updatedAt: now,
    noticeVersion: NOTICE_VERSION,
    fiduciary: HOSPITAL.fiduciary,
    patient: { ...input.patient, mobile: normaliseMobile(input.patient.mobile) },
    purposes,
    signature,
    history: [
      { at: now, action: input.decision, purposes: DEMO_PURPOSES.filter((p) => purposes[p.key].granted).map((p) => p.key), signature },
    ],
  };
  writeAll([record, ...all]);
  return record;
}

export async function getConsent(id: string): Promise<ConsentRecord | null> {
  return readAll().find((r) => r.id === id.trim().toUpperCase()) ?? null;
}

/** Look up by consent ID or by mobile number (newest first). */
export async function findConsents(query: string): Promise<ConsentRecord[]> {
  const q = query.trim();
  if (!q) return [];
  const all = readAll();
  const byId = all.filter((r) => r.id === q.toUpperCase());
  if (byId.length) return byId;
  const mobile = normaliseMobile(q);
  return mobile.length === 10 ? all.filter((r) => r.patient.mobile === mobile) : [];
}

/**
 * Withdraw some purposes, or all of them (`"all"`). Withdrawing everything — or every purpose
 * still granted — sets the record to Withdrawn. Returns the updated record and the new event.
 */
export async function withdrawConsent(
  id: string,
  which: PurposeKey[] | "all",
): Promise<{ record: ConsentRecord; event: ConsentEvent }> {
  const all = readAll();
  const idx = all.findIndex((r) => r.id === id);
  if (idx < 0) throw new StoreError("notFound", "Consent record not found");
  const rec = structuredClone(all[idx]);
  if (rec.status !== "granted") throw new StoreError("notActive", "Only an active consent can be withdrawn");

  const now = new Date().toISOString();
  const active = DEMO_PURPOSES.filter((p) => rec.purposes[p.key].granted).map((p) => p.key);
  const targets = which === "all" ? active : which.filter((k) => active.includes(k));
  if (!targets.length) throw new StoreError("nothingSelected", "Nothing selected to withdraw");

  for (const k of targets) rec.purposes[k] = { granted: false, withdrawnAt: now };
  const everything = targets.length === active.length;
  if (everything) rec.status = "withdrawn";
  rec.updatedAt = now;

  const signature = await sign([rec.id, now, "withdraw", targets.join(","), purposeFingerprint(rec.purposes)]);
  const event: ConsentEvent = { at: now, action: everything ? "withdrawn" : "purposes-withdrawn", purposes: targets, signature };
  rec.history.push(event);
  rec.signature = signature;

  all[idx] = rec;
  writeAll(all);
  return { record: rec, event };
}

export async function countConsents(): Promise<number> {
  return readAll().length;
}

/** Delete every demo record from this browser. */
export async function resetDemoData(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage blocked: nothing stored either */
  }
}

/** The visitor's chosen language for the demo, or null if they never picked one. */
export async function getLanguage(): Promise<Lang | null> {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(LANG_KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

export async function setLanguage(lang: Lang): Promise<void> {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* storage blocked: the choice just won't survive a reload */
  }
}
