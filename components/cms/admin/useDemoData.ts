"use client";

import { useEffect, useMemo, useState } from "react";
import { buildAudit, buildRecords } from "@/lib/admin-data";

/**
 * Sample data dated relative to the visitor's clock. It is built after mount, never during
 * server render, so the prerendered HTML and the browser can't disagree about dates.
 */
export function useDemoData() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return useMemo(
    () => (now ? { now, records: buildRecords(now), audit: buildAudit(now) } : null),
    [now],
  );
}
