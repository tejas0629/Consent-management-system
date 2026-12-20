import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AdminApp } from "@/components/cms/admin/AdminApp";
import { DemoFooter, Eyebrow } from "@/components/cms/ui";

export const metadata: Metadata = pageMetadata({
  title: "Admin Panel demo | Consent Management System | Bandiz Technoz",
  description: "Try the consent admin panel with sample data: dashboard, form builder, consent records, reports and audit log.",
  path: "/consent-management/admin-demo",
  og: "admin",
});

export default function AdminDemoPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none bg-brand-tint px-3 pb-16 pt-10 sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <Link href="/consent-management" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-2">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Overview
            </Link>
            <Eyebrow>Admin Panel · Live mock</Eyebrow>
            <h1 className="text-3xl sm:text-4xl">Run every consent from one place</h1>
            <p className="text-brand-body">Click around — every tab works on sample data.</p>
          </div>
          <Link href="/consent-management/demo" className="btn-secondary shrink-0">
            See what users see <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <AdminApp />
        <DemoFooter extra="Every record here is sample data." />
      </div>
    </main>
  );
}
