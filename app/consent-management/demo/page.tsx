import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ConsentWizard } from "@/components/cms/demo/ConsentWizard";
import { Eyebrow } from "@/components/cms/ui";
import { HOSPITAL } from "@/lib/consent-demo";

export const metadata: Metadata = {
  title: "Live consent demo | Consent Management System | Bandiz Technoz",
  description: "Register as a patient, choose consent purpose by purpose, get a receipt and withdraw — all in your browser.",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-brand-tint px-3 pb-12 pt-8 sm:px-6 sm:pt-12">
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
      </div>
    </main>
  );
}
