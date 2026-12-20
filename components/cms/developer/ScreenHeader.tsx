import { useId } from "react";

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
export function InertButton({ children, note = "Preview only — not wired up" }: { children: React.ReactNode; note?: string }) {
  const tip = useId();
  return (
    <span className="group relative inline-flex shrink-0">
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={tip}
        onClick={(e) => e.preventDefault()}
        className="btn-primary cursor-not-allowed opacity-70"
      >
        {children}
      </button>
      <span
        id={tip}
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-10 mt-1 whitespace-nowrap rounded-lg bg-brand-ink px-2 py-1 text-[11px] font-medium text-white opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {note}
      </span>
    </span>
  );
}
