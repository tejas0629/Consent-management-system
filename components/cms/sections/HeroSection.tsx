import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { BrowserMock, Eyebrow, Reveal, StatTile } from "@/components/cms/ui";
import { CONTACT_URL, IMAGES } from "@/lib/mock-data";

const STATS = [
  { value: "₹250 Cr", label: "Max DPDP penalty", tone: "danger" },
  { value: "5", label: "DPDP consent rules covered", tone: "primary" },
  { value: "< 1 day", label: "Integration time", tone: "primary" },
  { value: "100%", label: "Audit-ready records", tone: "success" },
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-surface px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:pb-24">
      {/* soft brand glow behind the screenshot */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-brand-primary-2/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start gap-5">
            <Reveal y={16}>
              <Eyebrow>DPDP Act 2023 Ready</Eyebrow>
            </Reveal>
            <Reveal y={16} delay={0.06}>
              <h1 className="text-[2.15rem] leading-[1.05] sm:text-5xl lg:text-6xl">Consent Management System</h1>
            </Reveal>
            <Reveal y={16} delay={0.12}>
              <p className="max-w-md text-lg text-brand-body">
                Collect, prove and manage consent — the way the law expects.
              </p>
            </Reveal>
            <Reveal y={16} delay={0.18} className="flex flex-wrap gap-3 pt-1">
              <Link href="/consent-management/demo" className="btn-primary">
                Try Live Demo <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={CONTACT_URL} className="btn-secondary">
                <CalendarCheck className="h-4 w-4" aria-hidden /> Book a Demo
              </a>
            </Reveal>
          </div>

          <Reveal y={16} delay={0.12} className="min-w-0">
            <BrowserMock url="bandiztechnoz.com/consent-management">
              <Image
                {...IMAGES.hero}
                alt={IMAGES.hero.alt}
                priority
                className="h-auto w-full"
                sizes="(min-width: 1024px) 600px, 100vw"
              />
            </BrowserMock>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} y={16} delay={0.2 + i * 0.06} className="h-full">
              <StatTile value={s.value} label={s.label} tone={s.tone} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
