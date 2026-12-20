// Mock data for the CMS showcase. Nothing here is real or persisted server-side.

/** Images in /public/images. Placeholders are 1200×800 PNGs; keep that ratio when swapping in real files. */
export const IMAGES = {
  hero: { src: "/images/hero-cms.png", width: 1200, height: 800, alt: "Consent Management System dashboard preview" },
  dpdpLaw: { src: "/images/dpdp-law.png", width: 1200, height: 800, alt: "DPDP Act 2023 overview" },
  adminPanel: { src: "/images/admin-panel.png", width: 1200, height: 800, alt: "Admin panel with consent analytics" },
  consentForm: { src: "/images/consent-form.png", width: 1200, height: 800, alt: "Mobile consent form with purpose toggles" },
  developerPanel: { src: "/images/developer-panel.png", width: 1200, height: 800, alt: "Developer panel with consent API" },
  complianceVault: { src: "/images/compliance-vault.png", width: 1200, height: 800, alt: "Compliance vault for consent records" },
  receiptSample: { src: "/images/receipt-sample.png", width: 1200, height: 800, alt: "Sample consent receipt" },
} as const;

/** "Book a Demo" target: the contact page on the main bandiztechnoz.com site. */
export const CONTACT_URL = "https://www.bandiztechnoz.com/contact-us/";

/** Public contact line shown in the closing call to action. */
export const CONTACT = {
  site: "https://www.bandiztechnoz.com/",
  siteLabel: "bandiztechnoz.com",
  email: "contact@bandiz.in",
  phone: "+91 97177 31487",
  phoneE164: "+919717731487",
} as const;

/* ------------------------------------------------------------------ */
/* Admin panel demo data                                               */
/* All contacts are masked. Times are stored as "days ago + clock time" */
/* so the sample always looks like the last 30 days; see lib/admin-data */
/* ------------------------------------------------------------------ */

export type PurposeId = "treatment" | "insurance" | "labReports" | "reminders" | "research" | "marketing";

export const PURPOSES: Record<PurposeId, { label: string; short: string }> = {
  treatment: { label: "Treatment & care", short: "Treatment" },
  insurance: { label: "Insurance claims", short: "Insurance" },
  labReports: { label: "Lab report sharing", short: "Lab reports" },
  reminders: { label: "Appointment reminders", short: "Reminders" },
  research: { label: "Health research", short: "Research" },
  marketing: { label: "Wellness offers", short: "Offers" },
};

export const PURPOSE_IDS = Object.keys(PURPOSES) as PurposeId[];

export type ConsentStatus = "granted" | "denied" | "withdrawn";

export const STATUS_LABEL: Record<ConsentStatus, string> = {
  granted: "Granted",
  denied: "Denied",
  withdrawn: "Withdrawn",
};

export type Channel = "Web" | "Mobile app" | "Front-desk tablet";

export type ConsentSeed = {
  id: string;
  name: string;
  phone: string;
  email: string;
  purposes: PurposeId[];
  status: ConsentStatus;
  /** Decision time: days before today, and HH:MM. */
  daysAgo: number;
  time: string;
  /** For withdrawn records: when consent was withdrawn. */
  withdrawnDaysAgo?: number;
  withdrawnTime?: string;
  channel: Channel;
  device: string;
};

/** Days ago that "Form v2" was published. Records after it carry notice v2.0. */
export const FORM_V2_DAYS_AGO = 15;

export const CONSENT_SEEDS: ConsentSeed[] = [
  { id: "CR-1028", name: "Aarav Sharma", phone: "9876xxxx21", email: "a****@gmail.com", purposes: ["treatment", "insurance", "reminders"], status: "granted", daysAgo: 0, time: "10:42", channel: "Web", device: "Chrome · Android" },
  { id: "CR-1027", name: "Priya Nair", phone: "9845xxxx07", email: "p****@yahoo.co.in", purposes: ["treatment", "labReports"], status: "granted", daysAgo: 0, time: "09:15", channel: "Mobile app", device: "iOS app 4.2" },
  { id: "CR-1026", name: "Rohan Mehta", phone: "9820xxxx64", email: "r****@gmail.com", purposes: ["marketing"], status: "denied", daysAgo: 1, time: "18:30", channel: "Web", device: "Safari · macOS" },
  { id: "CR-1025", name: "Ananya Iyer", phone: "9884xxxx19", email: "a****@outlook.com", purposes: ["treatment", "research"], status: "withdrawn", daysAgo: 1, time: "11:05", withdrawnDaysAgo: 0, withdrawnTime: "08:20", channel: "Mobile app", device: "Android app 4.2" },
  { id: "CR-1024", name: "Vikram Singh", phone: "9811xxxx52", email: "v****@gmail.com", purposes: ["treatment", "insurance"], status: "granted", daysAgo: 2, time: "14:48", channel: "Front-desk tablet", device: "Kiosk · Ward B" },
  { id: "CR-1023", name: "Sneha Kulkarni", phone: "9822xxxx38", email: "s****@rediffmail.com", purposes: ["reminders", "marketing"], status: "granted", daysAgo: 3, time: "16:10", channel: "Web", device: "Chrome · Windows" },
  { id: "CR-1022", name: "Arjun Reddy", phone: "9849xxxx73", email: "a****@gmail.com", purposes: ["research"], status: "denied", daysAgo: 3, time: "12:22", channel: "Web", device: "Edge · Windows" },
  { id: "CR-1021", name: "Kavya Menon", phone: "9895xxxx46", email: "k****@gmail.com", purposes: ["treatment", "labReports", "reminders"], status: "granted", daysAgo: 4, time: "10:00", channel: "Mobile app", device: "Android app 4.1" },
  { id: "CR-1020", name: "Rahul Gupta", phone: "9810xxxx85", email: "r****@outlook.com", purposes: ["treatment", "marketing"], status: "withdrawn", daysAgo: 5, time: "17:35", withdrawnDaysAgo: 2, withdrawnTime: "21:10", channel: "Web", device: "Chrome · Android" },
  { id: "CR-1019", name: "Meera Joshi", phone: "9823xxxx11", email: "m****@gmail.com", purposes: ["treatment", "insurance", "labReports"], status: "granted", daysAgo: 6, time: "09:40", channel: "Front-desk tablet", device: "Kiosk · OPD" },
  { id: "CR-1018", name: "Aditya Verma", phone: "9839xxxx90", email: "a****@yahoo.co.in", purposes: ["reminders"], status: "granted", daysAgo: 6, time: "13:55", channel: "Web", device: "Firefox · Linux" },
  { id: "CR-1017", name: "Pooja Patel", phone: "9825xxxx27", email: "p****@gmail.com", purposes: ["treatment", "research"], status: "granted", daysAgo: 8, time: "11:30", channel: "Mobile app", device: "iOS app 4.1" },
  { id: "CR-1016", name: "Siddharth Rao", phone: "9880xxxx58", email: "s****@gmail.com", purposes: ["marketing", "research"], status: "denied", daysAgo: 9, time: "15:05", channel: "Web", device: "Chrome · macOS" },
  { id: "CR-1015", name: "Neha Agarwal", phone: "9818xxxx33", email: "n****@outlook.com", purposes: ["treatment", "insurance", "reminders"], status: "granted", daysAgo: 10, time: "10:25", channel: "Front-desk tablet", device: "Kiosk · OPD" },
  { id: "CR-1014", name: "Karthik Subramanian", phone: "9840xxxx66", email: "k****@gmail.com", purposes: ["labReports", "research"], status: "withdrawn", daysAgo: 11, time: "12:50", withdrawnDaysAgo: 4, withdrawnTime: "19:45", channel: "Web", device: "Chrome · Windows" },
  { id: "CR-1013", name: "Ishita Banerjee", phone: "9830xxxx14", email: "i****@yahoo.co.in", purposes: ["treatment", "labReports"], status: "granted", daysAgo: 12, time: "09:05", channel: "Mobile app", device: "Android app 4.1" },
  { id: "CR-1012", name: "Manish Yadav", phone: "9415xxxx79", email: "m****@gmail.com", purposes: ["insurance"], status: "granted", daysAgo: 13, time: "16:40", channel: "Front-desk tablet", device: "Kiosk · Ward A" },
  { id: "CR-1011", name: "Divya Pillai", phone: "9847xxxx02", email: "d****@gmail.com", purposes: ["treatment", "reminders", "marketing"], status: "withdrawn", daysAgo: 14, time: "14:15", withdrawnDaysAgo: 6, withdrawnTime: "10:30", channel: "Web", device: "Safari · iOS" },
  { id: "CR-1010", name: "Harpreet Kaur", phone: "9814xxxx47", email: "h****@outlook.com", purposes: ["treatment", "insurance"], status: "granted", daysAgo: 17, time: "11:20", channel: "Front-desk tablet", device: "Kiosk · OPD" },
  { id: "CR-1009", name: "Farhan Qureshi", phone: "9867xxxx81", email: "f****@gmail.com", purposes: ["marketing"], status: "denied", daysAgo: 18, time: "19:00", channel: "Web", device: "Chrome · Android" },
  { id: "CR-1008", name: "Lakshmi Narayanan", phone: "9444xxxx35", email: "l****@gmail.com", purposes: ["treatment", "labReports", "research"], status: "granted", daysAgo: 19, time: "10:10", channel: "Mobile app", device: "iOS app 4.0" },
  { id: "CR-1007", name: "Nikhil Deshmukh", phone: "9850xxxx63", email: "n****@rediffmail.com", purposes: ["reminders", "marketing"], status: "withdrawn", daysAgo: 21, time: "13:30", withdrawnDaysAgo: 9, withdrawnTime: "17:05", channel: "Web", device: "Chrome · Windows" },
  { id: "CR-1006", name: "Ayesha Khan", phone: "9819xxxx28", email: "a****@gmail.com", purposes: ["treatment", "insurance", "labReports"], status: "granted", daysAgo: 22, time: "09:50", channel: "Front-desk tablet", device: "Kiosk · Ward B" },
  { id: "CR-1005", name: "Suresh Babu", phone: "9443xxxx70", email: "s****@yahoo.co.in", purposes: ["research"], status: "denied", daysAgo: 24, time: "15:45", channel: "Mobile app", device: "Android app 4.0" },
  { id: "CR-1004", name: "Tanvi Chatterjee", phone: "9831xxxx56", email: "t****@gmail.com", purposes: ["treatment", "reminders"], status: "granted", daysAgo: 25, time: "11:00", channel: "Web", device: "Chrome · macOS" },
  { id: "CR-1003", name: "Gaurav Malhotra", phone: "9811xxxx93", email: "g****@outlook.com", purposes: ["treatment", "insurance", "marketing"], status: "withdrawn", daysAgo: 26, time: "12:35", withdrawnDaysAgo: 12, withdrawnTime: "09:15", channel: "Web", device: "Edge · Windows" },
  { id: "CR-1002", name: "Deepa Hegde", phone: "9886xxxx40", email: "d****@gmail.com", purposes: ["treatment", "labReports"], status: "granted", daysAgo: 28, time: "10:45", channel: "Mobile app", device: "iOS app 4.0" },
  { id: "CR-1001", name: "Abhishek Tiwari", phone: "9935xxxx18", email: "a****@gmail.com", purposes: ["treatment", "insurance", "reminders"], status: "granted", daysAgo: 29, time: "16:20", channel: "Front-desk tablet", device: "Kiosk · OPD" },
];

export type AuditKind = "publish" | "withdraw" | "export" | "edit" | "login";

export type AuditSeed = { kind: AuditKind; action: string; actor: string; daysAgo: number; time: string };

/** Admin-side audit events. Withdrawal events are added from CONSENT_SEEDS in lib/admin-data. */
export const AUDIT_SEEDS: AuditSeed[] = [
  { kind: "login", action: "Signed in to admin panel", actor: "Dr. Meera Iyer · DPO", daysAgo: 0, time: "08:05" },
  { kind: "export", action: "Report exported (CSV, all records)", actor: "Dr. Meera Iyer · DPO", daysAgo: 1, time: "17:40" },
  { kind: "edit", action: "Retention for Lab report sharing set to 2 years", actor: "Rakesh Jain · Admin", daysAgo: 5, time: "12:00" },
  { kind: "export", action: "Report exported (PDF, monthly summary)", actor: "Dr. Meera Iyer · DPO", daysAgo: 7, time: "10:15" },
  { kind: "edit", action: "Notice text updated for Health research", actor: "Rakesh Jain · Admin", daysAgo: 10, time: "15:30" },
  { kind: "publish", action: "Form v2 published (notice v2.0)", actor: "Rakesh Jain · Admin", daysAgo: FORM_V2_DAYS_AGO, time: "18:00" },
  { kind: "edit", action: "Wellness offers purpose added", actor: "Rakesh Jain · Admin", daysAgo: 20, time: "11:45" },
  { kind: "publish", action: "Form v1 published (notice v1.0)", actor: "Rakesh Jain · Admin", daysAgo: 30, time: "09:00" },
];

/* Form builder palette */

export type FieldId = "name" | "email" | "phone" | "address" | "health" | "insurance";

export type FieldDef = {
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel" | "textarea";
  purpose: PurposeId;
  retention: string;
  required: boolean;
  notice: string;
};

export const FORM_FIELDS: Record<FieldId, FieldDef> = {
  name: { label: "Full name", placeholder: "As on your ID", type: "text", purpose: "treatment", retention: "5 years", required: true, notice: "To identify you and open your patient file." },
  email: { label: "Email", placeholder: "you@example.com", type: "email", purpose: "reminders", retention: "1 year", required: false, notice: "To email appointment reminders and receipts." },
  phone: { label: "Mobile number", placeholder: "10-digit mobile", type: "tel", purpose: "reminders", retention: "1 year", required: true, notice: "To send SMS reminders and your consent receipt." },
  address: { label: "Address", placeholder: "House, street, city, PIN", type: "textarea", purpose: "insurance", retention: "3 years", required: false, notice: "Needed by your insurer to process claims." },
  health: { label: "Health history", placeholder: "Allergies, conditions, medicines", type: "textarea", purpose: "treatment", retention: "5 years", required: true, notice: "So doctors can treat you safely." },
  insurance: { label: "Insurance policy no.", placeholder: "Policy / TPA ID", type: "text", purpose: "insurance", retention: "3 years", required: false, notice: "To file cashless claims with your insurer." },
};

export const FIELD_PALETTE: { id: FieldId; label: string }[] = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "address", label: "Address" },
  { id: "health", label: "Health Data" },
  { id: "insurance", label: "Insurance Info" },
];

export const RETENTION_OPTIONS = ["6 months", "1 year", "2 years", "3 years", "5 years", "Until withdrawn"];
