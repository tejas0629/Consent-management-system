// Generates the 1200×630 OpenGraph images in /public/og (one per route). Text only, brand colours.
// Run: node scripts/generate-og.mjs   (always overwrites; replace with designed images any time)
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "og");
mkdirSync(OUT, { recursive: true });

const PAGES = {
  overview: ["Consent Management System", "Consent for India's DPDP Act 2023: notice, choice, withdrawal, proof."],
  demo: ["Live consent demo", "Register, choose purposes, get a receipt, withdraw — in your browser."],
  admin: ["Admin panel preview", "Dashboard, form builder, consent records, reports and audit log."],
  developer: ["Developer panel preview", "API keys, JavaScript widget, webhooks, API docs and test logs."],
  compliance: ["Compliance Proof Vault preview", "Consent proofs, notice versions, withdrawals, access logs, reports."],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

for (const [name, [title, sub]] of Object.entries(PAGES)) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6D28D9"/><stop offset="1" stop-color="#3B1580"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1080" cy="80" r="260" fill="#8B5CF6" opacity="0.35"/>
  <circle cx="90" cy="600" r="200" fill="#D946A6" opacity="0.18"/>
  <text x="80" y="120" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#EDE7FA">Bandiz Technoz</text>
  <text x="80" y="320" font-family="Inter, Arial, sans-serif" font-size="68" font-weight="800" fill="#FFFFFF">${esc(title)}</text>
  <text x="80" y="390" font-family="Inter, Arial, sans-serif" font-size="30" fill="#EDE7FA">${esc(sub)}</text>
  <rect x="80" y="480" width="330" height="56" rx="16" fill="#FFFFFF" opacity="0.15"/>
  <text x="104" y="517" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="600" fill="#FFFFFF">DPDP Act 2023 · India</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(OUT, `${name}.png`));
  console.log("wrote", `public/og/${name}.png`);
}
