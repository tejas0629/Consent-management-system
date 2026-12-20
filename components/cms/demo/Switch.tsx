"use client";

import { Lock } from "lucide-react";
import { cn } from "@/lib/cn";

/** Toggle with role="switch". `locked` keeps it focusable and announced, but unchangeable. */
export function Switch({
  checked,
  onChange,
  locked = false,
  labelledBy,
  describedBy,
  id,
}: {
  checked: boolean;
  onChange?: (next: boolean) => void;
  locked?: boolean;
  labelledBy: string;
  describedBy?: string;
  id?: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-disabled={locked || undefined}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClick={() => !locked && onChange?.(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        checked ? "bg-brand-success" : "bg-brand-body/35",
        locked && "cursor-not-allowed opacity-80",
      )}
    >
      <span
        className={cn(
          "absolute top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-all",
          checked ? "left-6" : "left-1",
        )}
      >
        {locked && <Lock className="h-3 w-3 text-brand-body" aria-hidden />}
      </span>
    </button>
  );
}
