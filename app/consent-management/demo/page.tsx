import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ConsentWizard } from "@/components/cms/demo/ConsentWizard";
import { DemoFooter, Eyebrow } from "@/components/cms/ui";
import { HOSPITAL } from "@/lib/consent-demo";

export const metadata: Metadata = pageMetadata({
  title: "Live consent demo | Consent Management System | Bandiz Technoz",
  description: "Register as a patient at a fictional hospital, choose consent purpose by purpose, get a receipt and withdraw — all in your browser.",
  path: "/consent-management/demo",
  og: "demo",
});

export default function DemoPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none min-h-screen bg-brand-tint px-3 pb-12 pt-8 sm:px-6 sm:pt-12">
      <div className="mx-auto max-w-3xl">
        <div className="no-print mb-6 flex flex-col items-start gap-3">
          <Link href="/consent-management" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-2">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Overview
          </Link>
          <Eyebrow>Live demo · works in your browser</Eyebrow>
          <h1 className="text-3xl leading-tight sm:text-4xl">
            {HOSPITAL.name} — Patient Registration & Treatment Consent
          </h1>
        </div>
        <ConsentWizard />
        <DemoFooter extra="What you type stays in this browser until you reset it." />
      </div>
    </main>
  );
}
