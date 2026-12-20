import Link from "next/link";
import { ArrowRight, CalendarCheck, Globe, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/cms/ui";
import { CONTACT, CONTACT_URL } from "@/lib/mock-data";

export function FinalCtaSection() {
  return (
    <section id="get-started" aria-labelledby="final-cta-title" className="bg-gradient-to-br from-brand-primary to-[#3B1580] px-4 py-16 text-white sm:px-6 sm:py-20">
      <Reveal y={16} className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 id="final-cta-title" className="text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">Make consent the easy part</h2>
        <p className="mt-3 text-lg text-white/90">See it working, or let us map your gaps against the DPDP Act.</p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/consent-management/demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-primary shadow-soft transition hover:bg-brand-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Try Live Demo <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={CONTACT_URL}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden /> Schedule a Gap Assessment
          </a>
        </div>
        <address className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm not-italic text-white/90">
          <a href={CONTACT.site} className="inline-flex items-center gap-1.5 rounded hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <Globe className="h-4 w-4" aria-hidden /> {CONTACT.siteLabel}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1.5 rounded hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <Mail className="h-4 w-4" aria-hidden /> {CONTACT.email}
          </a>
          <a href={`tel:${CONTACT.phoneE164}`} className="inline-flex items-center gap-1.5 rounded hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <Phone className="h-4 w-4" aria-hidden /> {CONTACT.phone}
          </a>
        </address>
      </Reveal>
    </section>
  );
}
