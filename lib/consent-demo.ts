// Scenario, notice and validation for the live consent demo (/consent-management/demo).
// The hospital is fictional on purpose — keep it that way on a public page.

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

export const NOTICE_ROWS = [
  { what: "Name & contact", why: "Appointment booking", keep: "3 years" },
  { what: "Health records", why: "Diagnosis & treatment", keep: "7 years" },
  { what: "Insurance info", why: "Claim processing", keep: "5 years" },
  { what: "Phone & email", why: "Reminders and reports", keep: "Until withdrawn" },
] as const;

export type PurposeKey = "treatment" | "records" | "reminders" | "insurer" | "research" | "marketing";

export type DemoPurpose = { key: PurposeKey; label: string; explain: string; required: boolean; keep: string };

export const DEMO_PURPOSES: DemoPurpose[] = [
  { key: "treatment", label: "Treatment & diagnosis", explain: "Doctors use your details and health records to diagnose and treat you.", required: true, keep: "7 years" },
  { key: "records", label: "Medical records retention", explain: "We keep your medical records so your care history is there when you return.", required: true, keep: "7 years" },
  { key: "reminders", label: "Appointment reminders", explain: "SMS or WhatsApp reminders for appointments and ready reports.", required: false, keep: "Until withdrawn" },
  { key: "insurer", label: "Sharing with your insurer", explain: "We send bills and reports to your insurer for cashless claims.", required: false, keep: "5 years" },
  { key: "research", label: "Anonymised research", explain: "Your data, with your identity removed, may help medical research.", required: false, keep: "Until withdrawn" },
  { key: "marketing", label: "Health offers", explain: "Occasional offers on health check-ups and packages.", required: false, keep: "Until withdrawn" },
];

export const PURPOSE_BY_KEY = Object.fromEntries(DEMO_PURPOSES.map((p) => [p.key, p])) as Record<PurposeKey, DemoPurpose>;

export const REASONS = ["General consultation", "Follow-up visit", "Lab tests", "Surgery / procedure", "Emergency", "Other"];

export type PatientForm = {
  fullName: string;
  mobile: string;
  email: string;
  age: string;
  guardian: string;
  address: string;
  city: string;
  reason: string;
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

export type FormErrors = Partial<Record<keyof PatientForm, string>>;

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
  if (!name) e.fullName = "Enter your full name.";
  else if (name.length < 2 || !/^[\p{L} .'-]+$/u.test(name)) e.fullName = "Use letters only, at least 2 characters.";

  const m = normaliseMobile(f.mobile);
  if (!f.mobile.trim()) e.mobile = "Enter your mobile number.";
  else if (!/^[6-9]\d{9}$/.test(m)) e.mobile = "Enter a 10-digit Indian mobile number starting with 6–9.";

  if (!f.email.trim()) e.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter an email like name@example.com.";

  const age = Number(f.age);
  if (!f.age.trim()) e.age = "Enter your age.";
  else if (!Number.isInteger(age) || age < 0 || age > 120) e.age = "Enter an age between 0 and 120.";

  // DPDP Act s.9: a child's data needs verifiable consent from a parent or lawful guardian.
  if (isMinor(f.age) && f.guardian.trim().length < 2) e.guardian = "Under 18: enter the parent or guardian giving consent.";

  if (f.address.trim().length < 5) e.address = f.address.trim() ? "Add a little more detail (house, street, area)." : "Enter your address.";
  if (!f.city.trim()) e.city = "Enter your city.";
  if (!f.reason) e.reason = "Choose a reason for your visit.";
  return e;
}
