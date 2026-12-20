// Sample content for the Developer Panel showcase (/consent-management/developer-demo).
// Everything here is illustrative: no value is a working credential and nothing is ever called.
// Consent JSON reuses the Phase 4 demo's purpose keys, ID format and notice version.

import { DEMO_PURPOSES, HOSPITAL, NOTICE_ROWS, NOTICE_VERSION, type PurposeKey } from "./consent-demo";

export const WIDGET_SRC = "https://cdn.bandiz.in/consent.js";
export const API_BASE = "https://api.bandiz.in/v1";
/** Reserved example domain (RFC 2606): can never be a real customer endpoint. */
export const SAMPLE_WEBHOOK_URL = "https://hooks.example.com/bandiz/consent-events";
/** Placeholder rather than a fake secret, so nothing in the page looks like a leaked credential. */
export const SECRET_PLACEHOLDER = "<YOUR_SECRET_KEY>";

/* ---------------- API keys ---------------- */

export type SampleKey = {
  name: string;
  env: "Live" | "Test";
  masked: string;
  /** What the reveal button shows — obviously not a credential. */
  revealed: string;
  created: string;
  lastUsed: string;
};

export const SAMPLE_KEYS: SampleKey[] = [
  { name: "Website widget", env: "Live", masked: "pk_live_7f3a••••••••2c91", revealed: "pk_live_SAMPLE-KEY-NOT-REAL", created: "3 weeks ago", lastUsed: "2 min ago" },
  { name: "Patient app", env: "Live", masked: "pk_live_b81e••••••••04d7", revealed: "pk_live_SAMPLE-KEY-NOT-REAL", created: "2 weeks ago", lastUsed: "1 hour ago" },
  { name: "Staging", env: "Test", masked: "pk_test_5c20••••••••9ae3", revealed: "pk_test_SAMPLE-KEY-NOT-REAL", created: "5 days ago", lastUsed: "12 min ago" },
  { name: "Local development", env: "Test", masked: "pk_test_e94d••••••••71b0", revealed: "pk_test_SAMPLE-KEY-NOT-REAL", created: "Yesterday", lastUsed: "Never" },
];

/* ---------------- widget ---------------- */

export const WIDGET_POSITIONS = ["Bottom bar", "Corner card", "Centre modal"] as const;
export const WIDGET_THEMES = [
  { name: "Violet", hex: "#6D28D9" },
  { name: "Teal", hex: "#0F766E" },
  { name: "Slate", hex: "#334155" },
] as const;
export const WIDGET_LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
] as const;

export type WidgetPosition = (typeof WIDGET_POSITIONS)[number];
export type WidgetLang = (typeof WIDGET_LANGS)[number]["code"];

/** Banner copy per language. Hindi and Tamil should be reviewed by a native speaker before launch. */
export const BANNER_COPY: Record<WidgetLang, { title: string; body: string; accept: string; reject: string; choose: string }> = {
  en: { title: "Your data, your choice", body: "We use your data only for the purposes you agree to.", accept: "Accept all", reject: "Reject all", choose: "Choose purposes" },
  hi: { title: "आपका डेटा, आपकी पसंद", body: "हम आपका डेटा केवल उन्हीं उद्देश्यों के लिए उपयोग करते हैं जिनकी आप सहमति देते हैं।", accept: "सभी स्वीकार करें", reject: "सभी अस्वीकार करें", choose: "उद्देश्य चुनें" },
  ta: { title: "உங்கள் தரவு, உங்கள் விருப்பம்", body: "நீங்கள் ஒப்புக்கொள்ளும் நோக்கங்களுக்கு மட்டுமே உங்கள் தரவைப் பயன்படுத்துகிறோம்.", accept: "அனைத்தையும் ஏற்கவும்", reject: "அனைத்தையும் நிராகரி", choose: "நோக்கங்களைத் தேர்வுசெய்க" },
};

export function widgetSnippet(position: WidgetPosition, themeHex: string, lang: WidgetLang) {
  const pos = { "Bottom bar": "bottom", "Corner card": "corner", "Centre modal": "modal" }[position];
  return `<script src="${WIDGET_SRC}"
        data-key="pk_test_sample" defer></script>
<script>
  window.addEventListener("load", () => {
    BandizConsent.init({
      position: "${pos}",
      themeColor: "${themeHex}",
      language: "${lang}",
      noticeVersion: "${NOTICE_VERSION}",
      onDecision: (consent) => console.log(consent.id, consent.status),
    });
  });
</script>`;
}

/* ---------------- consent JSON (matches the Phase 4 record) ---------------- */

const SAMPLE_ID = "BZ-CNS-2026-A7K2QP";
const SAMPLE_SIG = "9c41e7d2b08f5a63c1e94d70f2a8b6e3d5c07a19f4e82b6d0c3a57e91f8d4b26";

const purposeMap = (granted: PurposeKey[], withdrawn: PurposeKey[] = []) =>
  Object.fromEntries(
    DEMO_PURPOSES.map((p) => [
      p.key,
      withdrawn.includes(p.key) ? { granted: false, withdrawn_at: "2026-12-20T12:41:08Z" } : { granted: granted.includes(p.key) },
    ]),
  );

const json = (v: unknown) => JSON.stringify(v, null, 2);

const createBody = {
  notice_version: NOTICE_VERSION,
  data_principal: { name: "Ananya Sharma", mobile: "9876xxxx21", email: "ananya@example.com" },
  purposes: ["treatment", "records", "reminders", "insurer"],
  channel: "web",
};

const consentRecord = {
  id: SAMPLE_ID,
  status: "granted",
  created_at: "2026-12-20T12:36:02Z",
  updated_at: "2026-12-20T12:36:02Z",
  notice_version: NOTICE_VERSION,
  fiduciary: HOSPITAL.fiduciary,
  data_principal: createBody.data_principal,
  purposes: purposeMap(["treatment", "records", "reminders", "insurer"]),
  signature: SAMPLE_SIG,
  receipt_url: `${API_BASE}/consents/${SAMPLE_ID}/receipt`,
};

export type Endpoint = {
  method: "GET" | "POST";
  path: string;
  summary: string;
  pathForCall: string;
  body?: unknown;
  response: string;
  status: string;
};

export const ENDPOINTS: Endpoint[] = [
  {
    method: "POST",
    path: "/v1/consents",
    summary: "Record a consent decision",
    pathForCall: "/consents",
    body: createBody,
    status: "201 Created",
    response: json(consentRecord),
  },
  {
    method: "GET",
    path: "/v1/consents/:id",
    summary: "Fetch a consent and its current state",
    pathForCall: `/consents/${SAMPLE_ID}`,
    status: "200 OK",
    response: json({ ...consentRecord, history: [{ at: consentRecord.created_at, action: "granted" }] }),
  },
  {
    method: "POST",
    path: "/v1/consents/:id/withdraw",
    summary: "Withdraw some purposes, or everything",
    pathForCall: `/consents/${SAMPLE_ID}/withdraw`,
    body: { purposes: ["reminders"] },
    status: "200 OK",
    response: json({
      id: SAMPLE_ID,
      status: "granted",
      updated_at: "2026-12-20T12:41:08Z",
      purposes: purposeMap(["treatment", "records", "insurer"], ["reminders"]),
      event: { action: "purposes-withdrawn", purposes: ["reminders"], at: "2026-12-20T12:41:08Z" },
      signature: "1b7e03c9a4d26f58e0b91c7a3d4f62e8b05c19a7d3e48f60b2c95a1e7d04f83c",
    }),
  },
  {
    method: "GET",
    path: "/v1/notices",
    summary: "List published notice versions",
    pathForCall: "/notices",
    status: "200 OK",
    response: json({
      data: [
        {
          version: NOTICE_VERSION,
          status: "published",
          fiduciary: HOSPITAL.fiduciary,
          collects: NOTICE_ROWS.map((r) => ({ data: r.what, purpose: r.why, retention: r.keep })),
          purposes: DEMO_PURPOSES.map((p) => ({ key: p.key, label: p.label, required: p.required })),
        },
      ],
    }),
  },
];

export type CodeLang = "cURL" | "Node" | "Python";
export const CODE_LANGS: CodeLang[] = ["cURL", "Node", "Python"];

export function requestSnippet(ep: Endpoint, lang: CodeLang) {
  const url = `${API_BASE}${ep.pathForCall}`;
  const body = ep.body ? JSON.stringify(ep.body, null, 2) : null;
  if (lang === "cURL") {
    return [
      `curl -X ${ep.method} ${url} \\`,
      `  -H "Authorization: Bearer ${SECRET_PLACEHOLDER}"${body ? " \\" : ""}`,
      ...(body ? [`  -H "Content-Type: application/json" \\`, `  -d '${body.replace(/\n/g, "\n  ")}'`] : []),
    ].join("\n");
  }
  if (lang === "Node") {
    return [
      `const res = await fetch("${url}", {`,
      `  method: "${ep.method}",`,
      `  headers: {`,
      `    Authorization: \`Bearer \${process.env.BANDIZ_SECRET_KEY}\`,`,
      ...(body ? [`    "Content-Type": "application/json",`] : []),
      `  },`,
      ...(body ? [`  body: JSON.stringify(${body.replace(/\n/g, "\n  ")}),`] : []),
      `});`,
      `const data = await res.json();`,
    ].join("\n");
  }
  return [
    `import os, requests`,
    ``,
    `res = requests.${ep.method.toLowerCase()}(`,
    `    "${url}",`,
    `    headers={"Authorization": f"Bearer {os.environ['BANDIZ_SECRET_KEY']}"},`,
    ...(body ? [`    json=${body.replace(/true/g, "True").replace(/false/g, "False").replace(/\n/g, "\n    ")},`] : []),
    `)`,
    `data = res.json()`,
  ].join("\n");
}

/* ---------------- webhooks ---------------- */

export const WEBHOOK_EVENTS = [
  { name: "consent.granted", on: true },
  { name: "consent.denied", on: true },
  { name: "consent.withdrawn", on: true },
  { name: "notice.updated", on: false },
];

export const DELIVERIES = [
  { event: "consent.withdrawn", status: "200 OK", ok: true, ms: 142, when: "2 min ago" },
  { event: "consent.granted", status: "200 OK", ok: true, ms: 118, when: "9 min ago" },
  { event: "consent.denied", status: "200 OK", ok: true, ms: 131, when: "26 min ago" },
  { event: "consent.granted", status: "503 Retry", ok: false, ms: 3004, when: "1 hour ago" },
  { event: "consent.granted", status: "200 OK", ok: true, ms: 97, when: "1 hour ago" },
];

export const WEBHOOK_PAYLOAD = json({
  id: "evt_sample_01",
  type: "consent.withdrawn",
  created_at: "2026-12-20T12:41:08Z",
  data: {
    consent_id: SAMPLE_ID,
    status: "granted",
    withdrawn: ["reminders"],
    notice_version: NOTICE_VERSION,
  },
});

/* ---------------- test logs ---------------- */

export type LogLevel = "INFO" | "OK" | "ERROR";
export type LogLine = { t: string; level: LogLevel; msg: string };

export const LOG_LINES: LogLine[] = [
  { t: "12:36:01.204", level: "INFO", msg: "Widget loaded on staging.example.com (pk_test_sample)" },
  { t: "12:36:01.231", level: "INFO", msg: `Notice ${NOTICE_VERSION} fetched · 6 purposes` },
  { t: "12:36:02.118", level: "OK", msg: `POST /v1/consents → 201 Created · ${SAMPLE_ID}` },
  { t: "12:36:02.260", level: "OK", msg: "Webhook consent.granted delivered · 200 OK · 142 ms" },
  { t: "12:38:44.902", level: "ERROR", msg: "POST /v1/consents → 422 · purposes[] missing required 'treatment'" },
  { t: "12:41:08.017", level: "OK", msg: `POST /v1/consents/${SAMPLE_ID}/withdraw → 200 OK` },
  { t: "12:41:08.164", level: "OK", msg: "Webhook consent.withdrawn delivered · 200 OK · 118 ms" },
];

/** Pre-written lines the "Run test integration" button replays. Nothing is executed. */
export const REPLAY_LINES: LogLine[] = [
  { t: "12:45:10.002", level: "INFO", msg: "Sample replay started — pre-written lines, no real check runs" },
  { t: "12:45:10.311", level: "OK", msg: "Widget script reachable (sample)" },
  { t: "12:45:10.640", level: "OK", msg: "POST /v1/consents → 201 Created (sample)" },
  { t: "12:45:10.902", level: "ERROR", msg: "Webhook endpoint timed out after 3000 ms (sample)" },
  { t: "12:45:12.115", level: "OK", msg: "Webhook retried · 200 OK · 131 ms (sample)" },
  { t: "12:45:12.200", level: "INFO", msg: "Sample replay finished · 3 OK · 1 ERROR" },
];
