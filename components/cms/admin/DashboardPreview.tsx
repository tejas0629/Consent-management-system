"use client";

import { DashboardView } from "./DashboardView";
import { useDemoData } from "./useDemoData";

/** Non-interactive dashboard used as a "screenshot" in the overview teaser. */
export default function DashboardPreview() {
  const data = useDemoData();
  if (!data) return <div className="h-full animate-pulse bg-brand-tint" />;
  return (
    <div inert className="pointer-events-none select-none p-4 sm:p-6">
      <DashboardView records={data.records} now={data.now} compact />
    </div>
  );
}
