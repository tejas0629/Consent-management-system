# Consent Management System — showcase pages

Marketing pages and working demos for Bandiz Technoz's Consent Management System (CMS) for India's
DPDP Act 2023. **This is a showcase, not the product.** There is no backend, no database and no email or SMS.

Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, framer-motion, lucide-react.

```bash
npm install
npm run dev        # http://localhost:3000/consent-management
npm run build      # static export into out/
npm run typecheck
npm run lint
```

## Static export

The site builds as a fully static site (`output: "export"` in `next.config.ts`), ready for Cloudflare
static hosting. `npm run build` writes every page to `out/`. There is no Node server in production.

- **`next start` no longer works.** To test a production build locally, serve `out/` with any static
  server that maps `/page` to `page.html`, the way Cloudflare does. For example: `npx serve out`.
- **The root redirect lives in `public/_redirects`** (`/ → /consent-management`, 301). Cloudflare applies it,
  and the build copies it to `out/`. A plain local static server ignores it. There, `/` redirects only
  once JavaScript has loaded.
- **Images are served unoptimised** (`images: { unoptimized: true }`). Next does not resize them or
  convert them to WebP, so `public/images/` files are sent as they are. Keep them small: the placeholders
  are 40–52 KB each.
- Don't add route handlers, server actions, middleware, `headers()`/`cookies()` or per-request metadata:
  the export build fails or drops them.

## Routes

| Route | What it is | Mock or functional |
| --- | --- | --- |
| `/` | Redirects to `/consent-management` (via `public/_redirects` on Cloudflare). | — |
| `/consent-management` | Overview page: hero, DPDP principles, with/without, four pillars, how it works, three panel teasers, who it's for, integrations, plans, FAQ, closing call to action. | Static content. The FAQ accordion is the only interactive part. |
| `/consent-management/demo` | Patient registration and consent at a fictional hospital: notice → details → consent → receipt → manage/withdraw. | **Functional**, in the browser only. Records are saved to `localStorage` and survive a reload. "Reset demo data" clears them. |
| `/consent-management/admin-demo` | Admin panel: dashboard, form builder, consent records, reports, audit log. | **Mostly functional on sample data.** Filters, pagination, the record dialog and CSV / receipt downloads work. Data comes from `lib/mock-data.ts` and resets on reload. Charts are static SVG. PDF export and Settings are disabled. |
| `/consent-management/developer-demo` | Developer panel: API keys, JavaScript widget, webhooks, API docs, test logs. | **Picture only.** Interactive: tab switching, Copy buttons, the widget preview's position/theme/language controls, the key reveal (shows an obviously fake key), and a scripted log replay. Nothing calls a network. |
| `/consent-management/compliance-demo` | Compliance Proof Vault: consent proof, notice versions and diff, withdrawal history, access logs, reports. | **Picture only.** Tab switching is the only interactivity. Export buttons are drawn and inert. |

Every demo and walkthrough page ends with the line "Demo only — no real data is stored or sent."

## Where things live

```
app/consent-management/          routes (one folder per page)
components/cms/ui/               shared primitives (SectionShell, BrowserMock, Badge, Reveal, TabbedConsole, …)
components/cms/sections/         overview-page sections
components/cms/demo/             live consent wizard (Phase 4)
components/cms/admin/            admin panel mock
components/cms/developer/        developer panel mock
components/cms/vault/            compliance vault mock
lib/mock-data.ts                 images map, contact details, admin sample data
lib/consent-demo.ts              fictional hospital, notice, purposes, validation
lib/developer-demo.ts            developer panel sample values
lib/compliance-demo.ts           vault sample values
lib/cms-store.ts                 the ONLY module that touches browser storage
lib/seo.ts                       canonical / OpenGraph helper and SITE_URL
```

## Brand tokens: two lists that must change together

Brand colours are defined twice, on purpose:

1. **`tailwind.config.ts` → `theme.extend.colors.brand`**, as hex values. Hex is needed so Tailwind
   opacity modifiers like `bg-brand-primary/10` work.
2. **`app/globals.css` → `:root { --brand-… }`**, as CSS variables. These are used by `bg-brand-gradient`
   and the global focus ring.

**Change a colour in both places, or the gradient and focus rings will drift from the rest of the UI.**

Also note:
- Badge text uses darker shades than the tokens so small text meets WCAG AA contrast. See `components/cms/ui/Badge.tsx`.
- The placeholder and OpenGraph generators in `scripts/` keep their own copy of the hex values for drawing.

Font: Inter, loaded in `app/layout.tsx`. Cards use `rounded-2xl`, buttons `rounded-xl`
(`.btn-primary` / `.btn-secondary` in `globals.css`).

## Replacing the placeholder images

The overview uses seven placeholder PNGs in `public/images/`, all 1200×800:

`hero-cms.png`, `dpdp-law.png`, `admin-panel.png`, `consent-form.png`, `developer-panel.png`,
`compliance-vault.png`, `receipt-sample.png`.

To use real images:

1. Export each at **1200×800 (3:2)**, or any size with the same ratio. Cards crop with `object-cover`.
2. Save it over the placeholder with the **same file name**. No code change is needed. Images are served
   as they are, unoptimised (see Static export), so compress them before saving.
3. If you change a file name, size or subject, update its entry in `IMAGES` in `lib/mock-data.ts`.
   **Rewrite the `alt` text there** so it describes the real picture.
4. If you delete a real image by mistake, `node scripts/generate-placeholders.mjs` recreates any missing placeholder.
   Add `--force` to overwrite all of them.

Social-share images live in `public/og/` (1200×630, one per route). `node scripts/generate-og.mjs` rebuilds them.
Designed images can replace them under the same names.

## Swapping in a real API: `lib/cms-store.ts`

`lib/cms-store.ts` is the **single boundary** between the live demo and storage. Today it reads and writes
one `localStorage` key, `bandiz-cms-demo:v1`.

- Every function is `async` and returns plain data: `createConsent`, `getConsent`, `findConsents`,
  `withdrawConsent`, `countConsents`, `resetDemoData`.
- To use a real backend, re-implement these functions with `fetch` calls and keep their signatures.
  The wizard and its steps will not need to change.
- ESLint blocks `localStorage` / `sessionStorage` everywhere except this file (`.eslintrc.json`), so the
  boundary can't quietly erode.
- The demo stores only name, mobile and email (data minimisation). The SHA-256 "signature" on receipts is
  illustrative. A real system should sign on the server.

## Conventions worth keeping

- **Sample data only.** Contacts are masked (`9876xxxx21`) and emails use `.example` or `example.com`.
  IPs are from the documentation range `203.0.113.0/24`.
  - Developer screens show `pk_` sample keys only, revealed as `…SAMPLE-KEY-NOT-REAL`.
  - Secret keys are written as `<YOUR_SECRET_KEY>`.
  - Arogya Care Hospital is fictional and must stay that way.
- **Privacy in the live demo:** nothing the visitor types leaves the browser. That means no analytics on the form,
  no query strings carrying data, and no network calls.
- **Server/client boundary:** sections are server components. Never pass a component function (e.g. a Lucide
  icon) from a server component into a client one. Render it on the server and wrap the markup in `<Reveal>`.
- **Accessibility:**
  - One `h1` per page and no skipped heading levels.
  - Every inert demo control is `aria-disabled` with an `aria-label` that says it is a preview.
  - Code panels and wide tables are focusable scroll regions.
  - Colour is never the only signal: log levels are prefixed INFO/OK/ERROR and diff lines carry +/−.
- **Motion:** `Reveal`, `SectionShell` and the test-log replay honour `prefers-reduced-motion`.
  `globals.css` also forces scroll reveals visible and shortens CSS transitions for those visitors.
- **Metadata:** each route calls `pageMetadata()` from `lib/seo.ts`, which sets the title, description, canonical URL
  and OpenGraph/Twitter image. `SITE_URL` there must match the live origin.
