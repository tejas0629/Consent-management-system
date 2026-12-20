import Link from "next/link";
import { ArrowRight, BarChart3, FileDown, FormInput } from "lucide-react";
import DashboardPreview from "@/components/cms/admin/DashboardPreview";
import { BrowserMock, Reveal, SectionShell } from "@/components/cms/ui";

const POINTS = [
  { icon: BarChart3, text: "Live counts of granted, denied and withdrawn consent" },
  { icon: FormInput, text: "Build forms purpose by purpose, with retention per field" },
  { icon: FileDown, text: "Search any record and export audit-ready CSV" },
];

export function AdminTeaserSection() {
  return (
    <SectionShell id="admin-panel" eyebrow="Admin panel" heading="See every consent at a glance" subheading="A working mock with sample data — click through all of it.">
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal y={16} className="min-w-0">
          <BrowserMock url="bandiztechnoz.com/consent-management/admin-demo">
            {/* Cropped live render of the dashboard tab; the fade signals there is more */}
            <div className="relative h-[460px] overflow-hidden sm:h-[420px]" aria-label="Preview of the admin dashboard" role="img">
              <DashboardPreview />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" aria-hidden />
            </div>
          </BrowserMock>
        </Reveal>
        <div className="flex flex-col items-start gap-6">
          <ul className="space-y-4">
            {POINTS.map(({ icon: Icon, text }, i) => (
              <li key={text}>
                <Reveal y={16} delay={0.08 * (i + 1)} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-medium text-brand-ink">{text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal y={16} delay={0.32}>
            <Link href="/consent-management/admin-demo" className="btn-primary">
              Open the admin demo <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
