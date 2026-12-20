"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

/** Minimal toast: one message at a time, announced politely to screen readers. */
export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((msg: string) => {
    if (timer.current) clearTimeout(timer.current);
    setMessage(msg);
    timer.current = setTimeout(() => setMessage(null), 3500);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const node = (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      {message && (
        <div className="pointer-events-auto flex items-center gap-2 rounded-xl bg-brand-ink px-4 py-3 text-sm font-medium text-white shadow-lift">
          <Info className="h-4 w-4 shrink-0 text-brand-primary-2" aria-hidden />
          {message}
        </div>
      )}
    </div>
  );

  return { show, node };
}
