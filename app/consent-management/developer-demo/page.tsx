import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DevConsole } from "@/components/cms/developer/DevConsole";
import { DemoFooter, Eyebrow } from "@/components/cms/ui";

export const metadata: Metadata = pageMetadata({
  title: "Developer Panel preview | Consent Management System | Bandiz Technoz",
  description: "Illustrative screens of the developer console: API keys, the JavaScript consent widget, webhooks, API docs and integration test logs.",
  path: "/consent-management/developer-demo",
  og: "developer",
});

export default function DeveloperDemoPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none bg-brand-tint px-3 pb-16 pt-10 sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <Link href="/consent-management" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-2">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Overview
            </Link>
            <Eyebrow>Developer Panel · Product preview</Eyebrow>
            <h1 className="text-3xl sm:text-4xl">Everything your developers need</h1>
            <p className="text-brand-body">Five screens, sample values only. Code snippets can be copied.</p>
          </div>
          <Link href="/consent-management/admin-demo" className="btn-secondary shrink-0">
            See the admin panel <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <DevConsole />
        <DemoFooter extra="Keys, endpoints and logs here are samples." />
      </div>
    </main>
  );
}
