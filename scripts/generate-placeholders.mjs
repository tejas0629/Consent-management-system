// Generates brand-coloured placeholder PNGs in /public/images.
// Real images can be dropped in later with the same file names.
// Run: node scripts/generate-placeholders.mjs  (skips files that already exist; pass --force to overwrite)
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "images");
const force = process.argv.includes("--force");

const C = {
  primary: "#6D28D9",
  primary2: "#8B5CF6",
  ink: "#1B0B35",
  body: "#4B4160",
  tint: "#F5F1FE",
  border: "#EDE7FA",
  accent: "#D946A6",
  success: "#16A34A",
  danger: "#DC2626",
  warn: "#D97706",
};

const W = 1200;
const H = 800;

const frame = (label, inner) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.primary}"/><stop offset="1" stop-color="${C.primary2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.tint}"/>
  <circle cx="1080" cy="120" r="220" fill="${C.primary2}" opacity="0.08"/>
  <circle cx="120" cy="700" r="180" fill="${C.accent}" opacity="0.06"/>
  ${inner}
  <rect x="40" y="${H - 72}" rx="16" width="${label.length * 11 + 48}" height="40" fill="white" stroke="${C.border}"/>
  <text x="64" y="${H - 45}" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="600" fill="${C.primary}">${label}</text>
</svg>`;

const browser = (x, y, w, h, body) => `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="white" stroke="${C.border}" stroke-width="2"/>
    <rect x="${x}" y="${y}" width="${w}" height="44" rx="20" fill="${C.tint}"/>
    <rect x="${x}" y="${y + 24}" width="${w}" height="20" fill="${C.tint}"/>
    <circle cx="${x + 24}" cy="${y + 22}" r="6" fill="${C.danger}" opacity="0.6"/>
    <circle cx="${x + 44}" cy="${y + 22}" r="6" fill="${C.warn}" opacity="0.6"/>
    <circle cx="${x + 64}" cy="${y + 22}" r="6" fill="${C.success}" opacity="0.6"/>
    <rect x="${x + 96}" y="${y + 12}" width="${w * 0.45}" height="20" rx="10" fill="white"/>
    ${body}
  </g>`;

const bar = (x, y, w, h = 14, fill = C.border, rx = 7) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;

const toggle = (x, y, on) => `
  <rect x="${x}" y="${y}" width="52" height="28" rx="14" fill="${on ? C.success : C.border}"/>
  <circle cx="${on ? x + 38 : x + 14}" cy="${y + 14}" r="10" fill="white"/>`;

const shield = (cx, cy, s = 1) => `
  <g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M0 -70 L60 -45 V5 C60 45 30 70 0 82 C-30 70 -60 45 -60 5 V-45 Z" fill="url(#g)"/>
    <path d="M-24 4 L-6 22 L28 -14" stroke="white" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

const images = {
  "hero-cms.png": frame(
    "Hero — Consent Management System",
    browser(
      140, 110, 920, 560,
      `${bar(180, 190, 260, 22, C.ink)}${bar(180, 228, 380)}${bar(180, 252, 320)}
       ${[0, 1, 2, 3].map((i) => `
         <rect x="180" y="${300 + i * 72}" width="520" height="56" rx="14" fill="white" stroke="${C.border}" stroke-width="2"/>
         ${bar(204, 322 + i * 72, 200)}
         ${toggle(620, 314 + i * 72, i !== 2)}`).join("")}
       <rect x="180" y="604" width="200" height="44" rx="12" fill="${C.primary}"/>
       ${shield(880, 400, 1.6)}`
    )
  ),
  "dpdp-law.png": frame(
    "DPDP Act 2023",
    `<rect x="380" y="100" width="440" height="560" rx="24" fill="white" stroke="${C.border}" stroke-width="2"/>
     <rect x="380" y="100" width="440" height="90" rx="24" fill="url(#g)"/>
     <text x="600" y="158" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="32" font-weight="700" fill="white">DPDP Act 2023</text>
     ${[0, 1, 2, 3, 4, 5, 6].map((i) => bar(430, 230 + i * 42, i % 3 === 2 ? 240 : 340)).join("")}
     ${shield(820, 600, 0.9)}`
  ),
  "admin-panel.png": frame(
    "Admin Panel",
    browser(
      100, 90, 1000, 600,
      `<rect x="100" y="134" width="200" height="556" fill="${C.tint}"/>
       ${[0, 1, 2, 3, 4].map((i) => bar(124, 170 + i * 44, 140, 14, i === 0 ? C.primary : C.border)).join("")}
       ${[["12,480", C.primary], ["9,842", C.success], ["1,204", C.danger], ["318", C.warn]]
         .map(([n, c], i) => `
           <rect x="${330 + i * 190}" y="164" width="170" height="100" rx="16" fill="white" stroke="${C.border}" stroke-width="2"/>
           <text x="${350 + i * 190}" y="214" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="${c}">${n}</text>
           ${bar(350 + i * 190, 232, 90)}`).join("")}
       <rect x="330" y="290" width="740" height="370" rx="16" fill="white" stroke="${C.border}" stroke-width="2"/>
       <polyline points="370,600 470,540 570,560 670,470 770,490 870,400 970,420 1040,350" fill="none" stroke="${C.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="370,630 470,610 570,620 670,590 770,600 870,570 970,580 1040,560" fill="none" stroke="${C.danger}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`
    )
  ),
  "consent-form.png": frame(
    "Consent Form",
    `<rect x="440" y="70" width="320" height="640" rx="44" fill="${C.ink}"/>
     <rect x="456" y="86" width="288" height="608" rx="32" fill="white"/>
     <rect x="560" y="98" width="80" height="18" rx="9" fill="${C.ink}"/>
     ${bar(484, 150, 180, 20, C.ink)}${bar(484, 182, 230)}
     ${[0, 1, 2, 3, 4].map((i) => `
       <rect x="484" y="${226 + i * 70}" width="232" height="56" rx="14" fill="${C.tint}"/>
       ${bar(500, 248 + i * 70, 110)}
       ${toggle(648, 240 + i * 70, i !== 3)}`).join("")}
     <rect x="484" y="606" width="232" height="48" rx="14" fill="${C.primary}"/>
     <text x="600" y="637" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="600" fill="white">I Consent</text>`
  ),
  "developer-panel.png": frame(
    "Developer Panel",
    `<rect x="120" y="100" width="960" height="580" rx="20" fill="${C.ink}"/>
     <circle cx="148" cy="128" r="6" fill="${C.danger}"/><circle cx="168" cy="128" r="6" fill="${C.warn}"/><circle cx="188" cy="128" r="6" fill="${C.success}"/>
     ${[
       [C.accent, 120], [C.primary2, 320], ["#C4B5FD", 260], ["#C4B5FD", 380], ["#C4B5FD", 200],
       [C.success, 300], [C.primary2, 180], ["#C4B5FD", 420], ["#C4B5FD", 240], [C.accent, 140],
     ].map(([c, w], i) => bar(160 + (i % 3 === 0 ? 0 : 32), 180 + i * 44, w, 16, c, 8)).join("")}
     <rect x="760" y="180" width="280" height="140" rx="16" fill="${C.primary}" opacity="0.35"/>
     <text x="784" y="236" font-family="monospace" font-size="22" fill="white">POST /consent</text>
     <text x="784" y="276" font-family="monospace" font-size="22" fill="${C.success}">201 Created</text>`
  ),
  "compliance-vault.png": frame(
    "Compliance Vault",
    `<rect x="380" y="150" width="440" height="460" rx="40" fill="white" stroke="${C.border}" stroke-width="3"/>
     <circle cx="600" cy="380" r="140" fill="${C.tint}" stroke="${C.primary2}" stroke-width="6"/>
     <circle cx="600" cy="380" r="90" fill="url(#g)"/>
     ${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="594" y="230" width="12" height="40" rx="6" fill="${C.primary}" transform="rotate(${a} 600 380)"/>`).join("")}
     <rect x="580" y="350" width="40" height="60" rx="8" fill="white"/>
     <circle cx="600" cy="350" r="22" fill="none" stroke="white" stroke-width="10"/>
     ${[0, 1, 2].map((i) => `<rect x="${860}" y="${220 + i * 110}" width="200" height="80" rx="14" fill="white" stroke="${C.border}" stroke-width="2"/>${bar(884, 248 + i * 110, 120)}${bar(884, 270 + i * 110, 80, 10, C.success)}`).join("")}`
  ),
  "receipt-sample.png": frame(
    "Consent Receipt",
    `<path d="M440 80 H760 V700 L733 680 L706 700 L679 680 L652 700 L625 680 L598 700 L571 680 L544 700 L517 680 L490 700 L463 680 L440 700 Z" fill="white" stroke="${C.border}" stroke-width="2"/>
     <rect x="440" y="80" width="320" height="80" fill="url(#g)"/>
     <text x="600" y="130" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700" fill="white">Consent Receipt</text>
     ${[0, 1, 2, 3, 4, 5].map((i) => `${bar(470, 196 + i * 50, 120)}${bar(630, 196 + i * 50, 100, 14, i === 4 ? C.success : C.border)}`).join("")}
     <rect x="470" y="510" width="96" height="96" rx="8" fill="${C.tint}" stroke="${C.ink}" stroke-width="2"/>
     ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => ((r + c) % 2 ? `<rect x="${482 + c * 20}" y="${522 + r * 20}" width="14" height="14" fill="${C.ink}"/>` : "")).join("")).join("")}
     ${shield(680, 560, 0.6)}`
  ),
};

mkdirSync(OUT, { recursive: true });
for (const [name, svg] of Object.entries(images)) {
  const file = join(OUT, name);
  if (existsSync(file) && !force) {
    console.log(`skip  ${name} (exists)`);
    continue;
  }
  await sharp(Buffer.from(svg)).png().toFile(file);
  console.log(`wrote ${name}`);
}
