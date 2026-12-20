"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export function ScreenHeader({ title, caption, action }: { title: string; caption: string; action?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-xl sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm text-brand-body">{caption}</p>
      </div>
      {action}
    </div>
  );
}

/** A button that is drawn but deliberately not wired. Focusable and announced as unavailable. */
export function InertButton({
  children,
  note = "Preview only — not wired up",
  variant = "primary",
  label,
  align = "right",
}: {
  children: React.ReactNode;
  note?: string;
  variant?: "primary" | "secondary";
  /** Accessible name, always set: says what the control is and that it is a preview. */
  label: string;
  /** Which edge the tooltip lines up with. */
  align?: "left" | "right";
}) {
  const tip = useId();
  return (
    <span className="group relative inline-flex shrink-0">
      <button
        type="button"
        aria-disabled="true"
        aria-label={`${label} (${note})`}
        aria-describedby={tip}
        onClick={(e) => e.preventDefault()}
        className={cn(variant === "primary" ? "btn-primary" : "btn-secondary", "cursor-not-allowed opacity-70")}
      >
        {children}
      </button>
      <span
        id={tip}
        role="tooltip"
        className={cn("pointer-events-none absolute top-full", align === "right" ? "right-0" : "left-0", " z-10 mt-1 whitespace-nowrap rounded-lg bg-brand-ink px-2 py-1 text-[11px] font-medium text-white opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100")}
      >
        {note}
      </span>
    </span>
  );
}
