import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrowserMock, SectionShell } from "@/components/cms/ui";
import { IMAGES } from "@/lib/mock-data";

export default function AdminDemoPage() {
  return (
    <main>
      <SectionShell eyebrow="Admin Demo" heading="Admin dashboard demo" subheading="See consents the way a Data Fiduciary does.">
        <BrowserMock url="bandiztechnoz.com/consent-management/admin-demo" className="mx-auto max-w-3xl">
          <Image {...IMAGES.adminPanel} alt={IMAGES.adminPanel.alt} className="h-auto w-full" sizes="(min-width: 768px) 768px, 100vw" />
        </BrowserMock>
        <div className="mt-10 text-center">
          <Link href="/consent-management" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to overview
          </Link>
        </div>
      </SectionShell>
    </main>
  );
}
