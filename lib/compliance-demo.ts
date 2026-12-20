// Sample content for the Compliance Proof Vault mockup (/consent-management/compliance-demo).
// A picture of the product: every value is illustrative. No hash is computed here; the proof hash
// is a fixed sample string. IPs use the reserved documentation range (203.0.113.0/24).

import { HOSPITAL, NOTICE_VERSION, type PurposeKey } from "./consent-demo";

/* 1 · Consent proof ------------------------------------------------------ */

export const PROOF = {
  consentId: "BZ-CNS-2026-A7K2QP",
  hash: "9f2c4e81b07d3a6f5e19c0d28b7a4f63e1d905c7a2b84f6e0d3c9a17b5e2f408",
  timestamp: "18 Dec 2026, 10:42:17 IST (UTC+05:30)",
  ip: "203.0.113.42",
  device: "Android 14 · Mobile",
  browser: "Chrome 131",
  noticeVersion: NOTICE_VERSION,
  fiduciary: HOSPITAL.fiduciary,
} as const;

export const PROOF_POINTS = [
  { title: "Sealed at the moment of consent", text: "Time, device and notice version are captured together." },
  { title: "Any change shows", text: "Edit one character and the hash no longer matches." },
  { title: "Chained to the audit trail", text: "Each proof links to the entry before it." },
] as const;

/* 2 · Notice & form versions -------------------------------------------- */

export type NoticeVersion = { version: string; date: string; change: string; principals: number; current?: boolean };

export const NOTICE_VERSIONS: NoticeVersion[] = [
  { version: "v1.2", date: "2 Nov 2026", change: "Research made opt-in; grievance reply cut to 7 days; Hindi notice added.", principals: 2341, current: true },
  { version: "v1.1", date: "4 May 2026", change: "Insurer sharing added as its own purpose, with retention periods.", principals: 1086 },
  { version: "v1.0", date: "12 Jan 2026", change: "First notice: treatment, records and reminders.", principals: 412 },
];

export type DiffKind = "same" | "add" | "del";
/** Side-by-side rows. `before` is v1.1, `after` is v1.2; null leaves that side blank. */
export const NOTICE_DIFF: { before: { kind: DiffKind; text: string } | null; after: { kind: DiffKind; text: string } | null }[] = [
  { before: { kind: "same", text: "Treatment & diagnosis — required" }, after: { kind: "same", text: "Treatment & diagnosis — required" } },
  { before: { kind: "same", text: "Medical records retention — required" }, after: { kind: "same", text: "Medical records retention — required" } },
  { before: { kind: "del", text: "Research — included by default" }, after: { kind: "add", text: "Anonymised research — optional, off by default" } },
  { before: { kind: "same", text: "Sharing with your insurer — optional" }, after: { kind: "same", text: "Sharing with your insurer — optional" } },
  { before: { kind: "del", text: "Grievances answered within 30 days" }, after: { kind: "add", text: "Grievances answered within 7 days" } },
  { before: null, after: { kind: "add", text: "Notice available in Hindi" } },
  { before: { kind: "same", text: "Withdraw any time from your consent link" }, after: { kind: "same", text: "Withdraw any time from your consent link" } },
];

/* 3 · Withdrawal history ------------------------------------------------- */

export type Withdrawal = {
  name: string;
  contact: string;
  consentId: string;
  when: string;
  channel: string;
  before: PurposeKey[];
  after: PurposeKey[];
};

export const WITHDRAWALS: Withdrawal[] = [
  {
    name: "Ananya Sharma", contact: "9876xxxx21", consentId: "BZ-CNS-2026-A7K2QP", when: "20 Dec 2026, 12:41 IST", channel: "Self-service link",
    before: ["treatment", "records", "reminders", "insurer"], after: ["treatment", "records", "insurer"],
  },
  {
    name: "Rahul Gupta", contact: "9810xxxx85", consentId: "BZ-CNS-2026-K4M8TW", when: "19 Dec 2026, 21:10 IST", channel: "Self-service link",
    before: ["treatment", "records", "reminders", "marketing"], after: [],
  },
  {
    name: "Fatima Khan", contact: "9123xxxx07", consentId: "BZ-CNS-2026-P9X3RD", when: "17 Dec 2026, 16:05 IST", channel: "Front desk, on request",
    before: ["treatment", "records", "insurer", "research"], after: ["treatment", "records", "insurer"],
  },
  {
    name: "Vikram Nair", contact: "9945xxxx52", consentId: "BZ-CNS-2026-H2C6NB", when: "14 Dec 2026, 09:28 IST", channel: "SMS link",
    before: ["treatment", "records", "reminders", "insurer", "marketing"], after: ["treatment", "records", "insurer"],
  },
];

/* 4 · Data access logs --------------------------------------------------- */

export const ACCESS_LOGS = [
  { who: "Dr. Meera Iyer", role: "Treating Physician", principal: "Ananya Sharma · 9876xxxx21", when: "20 Dec 2026, 09:14 IST", from: "OPD Room 4 · Pune campus", purpose: "Treatment review" },
  { who: "Sanjay Kulkarni", role: "Billing", principal: "Ananya Sharma · 9876xxxx21", when: "20 Dec 2026, 09:52 IST", from: "Billing desk 2 · Pune campus", purpose: "Invoice for insurer claim" },
  { who: "Neha Joshi", role: "Lab Technician", principal: "Vikram Nair · 9945xxxx52", when: "19 Dec 2026, 17:20 IST", from: "Pathology lab · Pune campus", purpose: "Upload blood report" },
  { who: "Priya Menon", role: "Compliance Manager", principal: "Rahul Gupta · 9810xxxx85", when: "19 Dec 2026, 21:32 IST", from: "Admin office · Pune campus", purpose: "Verify full withdrawal" },
  { who: "Dr. Arjun Reddy", role: "Treating Physician", principal: "Fatima Khan · 9123xxxx07", when: "18 Dec 2026, 11:05 IST", from: "Ward 3 nurses' station", purpose: "Post-op follow-up" },
  { who: "Kavya Das", role: "Front Desk", principal: "Fatima Khan · 9123xxxx07", when: "17 Dec 2026, 16:03 IST", from: "Reception · Pune campus", purpose: "Record withdrawal request" },
  { who: "Sanjay Kulkarni", role: "Billing", principal: "Vikram Nair · 9945xxxx52", when: "16 Dec 2026, 14:47 IST", from: "Billing desk 2 · Pune campus", purpose: "Cashless claim follow-up" },
  { who: "Dr. Kavita Rao", role: "Data Protection Officer", principal: "Rahul Gupta · 9810xxxx85", when: "15 Dec 2026, 10:18 IST", from: "Remote · company VPN", purpose: "Grievance G-114 review" },
] as const;

/* 5 · Exportable reports ------------------------------------------------- */

export const REPORTS = [
  { key: "audit", title: "DPDP Audit Pack", text: "Notices, proofs and logs for a period, in one bundle." },
  { key: "register", title: "Consent Register", text: "Every consent with status, purposes and notice version." },
  { key: "withdrawal", title: "Withdrawal Report", text: "Who withdrew what, when, and how it was actioned." },
  { key: "access", title: "Access Log", text: "Every view of personal data, with role and purpose." },
] as const;

export const ASSURANCES = ["Encrypted at rest", "Hosted in India", "Immutable audit trail", "Role-based access"] as const;
