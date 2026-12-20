import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Badge, BrowserMock, Reveal, SectionShell } from "@/components/cms/ui";
import { cn } from "@/lib/cn";
import { IMAGES } from "@/lib/mock-data";

type Pillar = {
  title: string;
  promise: string;
  bullets: [string, string, string];
  image: (typeof IMAGES)[keyof typeof IMAGES];
  url: string;
  href: string;
  linkLabel: string;
  highlight?: boolean;
  /** Anchor on the card itself (see note on #compliance below). */
  id?: string;
};

const PILLARS: Pillar[] = [
  {
    title: "Admin Panel",
    promise: "Run every consent from one dashboard.",
    bullets: [
      "Build consent forms, purpose by purpose",
      "Consent records: who gave, who refused, who withdrew",
      "Reports and audit history, downloadable",
    ],
    image: IMAGES.adminPanel,
    url: "bandiztechnoz.com/consent-management/admin-demo",
    href: "/consent-management/admin-demo",
    linkLabel: "See the admin demo",
  },
  {
    title: "Consent Interface",
    promise: "What your users see — clear and in their control.",
    bullets: [
      "Plain-language notice: what, why, how long",
      "Accept, reject or withdraw per purpose",
      "Consent receipt by email and SMS, instantly",
    ],
    image: IMAGES.consentForm,
    url: "bandiztechnoz.com/consent-management/demo",
    href: "/consent-management/demo",
    linkLabel: "Try the live demo",
  },
  {
    title: "Developer Panel",
    promise: "Plug consent into any app in an afternoon.",
    bullets: [
      "API keys, JavaScript widget, webhook configuration",
      "Full API documentation with code samples",
      "Integration testing logs, live",
    ],
    image: IMAGES.developerPanel,
    url: "bandiztechnoz.com/consent-management/developer-demo",
    href: "/consent-management/developer-demo",
    linkLabel: "See the developer demo",
    highlight: true,
  },
  {
    title: "Compliance Proof Vault",
    promise: "Proof you can produce on demand.",
    bullets: [
      "Consent proof with hash, time, device and notice version",
      "Notice and form versions, withdrawal history",
      "Data access logs and exportable reports",
    ],
    image: IMAGES.complianceVault,
    url: "bandiztechnoz.com/consent-management/vault",
    href: "#compliance",
    linkLabel: "See the vault",
    highlight: true,
    // Temporary home for #compliance until the Phase 6 section exists; move the id there then.
    id: "compliance",
  },
];

function PillarCard({ pillar, n }: { pillar: Pillar; n: number }) {
  return (
    <article
      id={pillar.id}
      className={cn(
        "relative flex h-full scroll-mt-24 flex-col rounded-2xl border bg-white p-6 shadow-soft transition-shadow hover:shadow-lift sm:p-8",
        pillar.highlight ? "border-2 border-brand-primary/60" : "border-brand-border",
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-lg font-bold text-white shadow-soft">
          {String(n).padStart(2, "0")}
        </span>
        {pillar.highlight && <Badge variant="accent">What makes us different</Badge>}
      </div>

      <h3 className="text-2xl">{pillar.title}</h3>
      <p className="mt-1 text-brand-body">{pillar.promise}</p>

      <ul className="mt-5 space-y-2.5">
        {pillar.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-sm text-brand-ink">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-success text-white">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
            </span>
            {b}
          </li>
        ))}
      </ul>

      <BrowserMock url={pillar.url} className="mt-6 shadow-soft" bodyClassName="relative h-44 sm:h-48">
        <Image
          src={pillar.image.src}
          alt={pillar.image.alt}
          fill
          className="object-cover object-center"
          sizes="(min-width: 768px) 520px, 100vw"
        />
      </BrowserMock>

      {/* mt-auto pins the link to the bottom so links line up across equal-height cards */}
      <div className="mt-auto pt-6">
        <Link
          href={pillar.href}
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-primary hover:text-brand-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          See it <ArrowRight className="h-4 w-4" aria-hidden />
          <span className="sr-only">: {pillar.linkLabel}</span>
        </Link>
      </div>
    </article>
  );
}

export function FourPillarsSection() {
  return (
    <SectionShell
      id="what-we-provide"
      eyebrow="What we provide"
      heading="Four pillars, one consent system"
      subheading="Everything from the first notice to the final audit."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} y={16} delay={(i % 2) * 0.08} className="h-full min-w-0">
            <PillarCard pillar={p} n={i + 1} />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
