// Scenario, notice and validation for the live consent demo (/consent-management/demo).
// The hospital is fictional on purpose — keep it that way on a public page.
// Every user-facing string is in lib/consent-i18n.ts; this file holds structure and rules only.

import { purposeMsg, translate, type KeepId, type MsgId, type NoticeRowKey, type ReasonKey } from "./consent-i18n";

export const NOTICE_VERSION = "v1.2";

export const HOSPITAL = {
  name: "Arogya Care Hospital",
  /** Data Fiduciary under the DPDP Act. */
  fiduciary: "Arogya Care Hospital Pvt. Ltd.",
  dpoName: "Dr. Kavita Rao",
  /** .example is a reserved domain: this can never reach a real inbox. */
  dpoEmail: "dpo@arogya-care.example",
  grievanceEmail: "grievance@arogya-care.example",
  grievanceDays: 7,
} as const;

export type PurposeKey = "treatment" | "records" | "reminders" | "insurer" | "research" | "marketing";

/** Notice table rows. Text lives in lib/consent-i18n.ts; `what/why/keep` are the English copies for other pages. */
const NOTICE_ROW_DEFS: { key: NoticeRowKey; keepId: KeepId }[] = [
  { key: "contact", keepId: "keep.3y" },
  { key: "health", keepId: "keep.7y" },
  { key: "insurance", keepId: "keep.5y" },
  { key: "phoneEmail", keepId: "keep.untilWithdrawn" },
];
export const NOTICE_ROWS = NOTICE_ROW_DEFS.map((r) => ({
  ...r,
  whatId: `notice.row.${r.key}.what` as const satisfies MsgId,
  whyId: `notice.row.${r.key}.why` as const satisfies MsgId,
  what: translate("en", `notice.row.${r.key}.what`),
  why: translate("en", `notice.row.${r.key}.why`),
  keep: translate("en", r.keepId),
}));

export type DemoPurpose = {
  key: PurposeKey;
  required: boolean;
  keepId: KeepId;
  /** English copies for pages outside the demo (developer docs, vault). The demo itself uses the ids. */
  label: string;
  explain: string;
  keep: string;
};

const PURPOSE_DEFS: { key: PurposeKey; required: boolean; keepId: KeepId }[] = [
  { key: "treatment", required: true, keepId: "keep.7y" },
  { key: "records", required: true, keepId: "keep.7y" },
  { key: "reminders", required: false, keepId: "keep.untilWithdrawn" },
  { key: "insurer", required: false, keepId: "keep.5y" },
  { key: "research", required: false, keepId: "keep.untilWithdrawn" },
  { key: "marketing", required: false, keepId: "keep.untilWithdrawn" },
];

export const DEMO_PURPOSES: DemoPurpose[] = PURPOSE_DEFS.map((p) => ({
  ...p,
  label: translate("en", purposeMsg(p.key, "label")),
  explain: translate("en", purposeMsg(p.key, "explain")),
  keep: translate("en", p.keepId),
}));

export const PURPOSE_BY_KEY = Object.fromEntries(DEMO_PURPOSES.map((p) => [p.key, p])) as Record<PurposeKey, DemoPurpose>;

/** Reason-for-visit options. The form stores the key, so switching language keeps the selection. */
export const REASONS: ReasonKey[] = ["consultation", "followUp", "labTests", "surgery", "emergency", "other"];
export const reasonMsg = (k: ReasonKey) => `reason.${k}` as const satisfies MsgId;

export type PatientForm = {
  fullName: string;
  mobile: string;
  email: string;
  age: string;
  guardian: string;
  address: string;
  city: string;
  reason: ReasonKey | "";
  insurer: string;
};

export const EMPTY_FORM: PatientForm = {
  fullName: "",
  mobile: "",
  email: "",
  age: "",
  guardian: "",
  address: "",
  city: "",
  reason: "",
  insurer: "",
};

/** Field → message id; translated when shown, so errors follow the language switch. */
export type FormErrors = Partial<Record<keyof PatientForm, MsgId>>;

/** Field order used for "focus the first error". */
export const FIELD_ORDER: (keyof PatientForm)[] = ["fullName", "mobile", "email", "age", "guardian", "address", "city", "reason", "insurer"];

export const digitsOnly = (s: string) => s.replace(/\D/g, "");

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix and spaces. */
export function normaliseMobile(s: string) {
  let d = digitsOnly(s);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

export const isMinor = (age: string) => {
  const n = Number(age);
  return age.trim() !== "" && Number.isInteger(n) && n >= 0 && n < 18;
};

export function validatePatient(f: PatientForm): FormErrors {
  const e: FormErrors = {};
  const name = f.fullName.trim();
  if (!name) e.fullName = "err.fullName.required";
  // \p{M} covers Indic vowel signs and the virama, so Devanagari names like "अनन्या" pass.
  else if (name.length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(name)) e.fullName = "err.fullName.invalid";

  const m = normaliseMobile(f.mobile);
  if (!f.mobile.trim()) e.mobile = "err.mobile.required";
  else if (!/^[6-9]\d{9}$/.test(m)) e.mobile = "err.mobile.invalid";

  if (!f.email.trim()) e.email = "err.email.required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "err.email.invalid";

  const age = Number(f.age);
  if (!f.age.trim()) e.age = "err.age.required";
  else if (!Number.isInteger(age) || age < 0 || age > 120) e.age = "err.age.invalid";

  // DPDP Act s.9: a child's data needs verifiable consent from a parent or lawful guardian.
  if (isMinor(f.age) && f.guardian.trim().length < 2) e.guardian = "err.guardian.required";

  if (f.address.trim().length < 5) e.address = f.address.trim() ? "err.address.short" : "err.address.required";
  if (!f.city.trim()) e.city = "err.city.required";
  if (!f.reason) e.reason = "err.reason.required";
  return e;
}
