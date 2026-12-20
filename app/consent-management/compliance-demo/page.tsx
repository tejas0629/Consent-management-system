import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AssuranceStrip } from "@/components/cms/vault/AssuranceStrip";
import { VaultConsole } from "@/components/cms/vault/VaultConsole";
import { DemoFooter, Eyebrow } from "@/components/cms/ui";

export const metadata: Metadata = pageMetadata({
  title: "Compliance Proof Vault preview | Consent Management System | Bandiz Technoz",
  description: "Illustrative screens of the Compliance Proof Vault: consent proofs, notice versions, withdrawal history, data access logs and reports.",
  path: "/consent-management/compliance-demo",
  og: "compliance",
});

export default function ComplianceDemoPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none bg-brand-tint px-3 pb-16 pt-10 sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <Link href="/consent-management" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-2">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Overview
            </Link>
            <Eyebrow>Compliance Proof Vault · Product preview</Eyebrow>
            <h1 className="text-3xl sm:text-4xl">Proof you can produce on demand</h1>
            <p className="text-brand-body">Five screens, sample records only. Arogya Care Hospital is fictional.</p>
          </div>
          <Link href="/consent-management/developer-demo" className="btn-secondary shrink-0">
            See the developer panel <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <VaultConsole />
        <div className="mt-8">
          <AssuranceStrip />
        </div>
        <DemoFooter extra="Records, hashes and logs here are samples." />
      </div>
    </main>
  );
}
