import { cn } from "@/lib/cn";

type StatTileProps = {
  value: React.ReactNode;
  label: string;
  tone?: "primary" | "success" | "danger" | "warn" | "ink";
  className?: string;
};

const toneClass = {
  primary: "text-brand-primary",
  success: "text-brand-success",
  danger: "text-brand-danger",
  warn: "text-brand-warn",
  ink: "text-brand-ink",
};

export function StatTile({ value, label, tone = "primary", className }: StatTileProps) {
  return (
    <div className={cn("rounded-2xl border border-brand-border bg-white p-5 shadow-soft", className)}>
      <div className={cn("text-3xl font-bold tracking-tight sm:text-4xl", toneClass[tone])}>{value}</div>
      <div className="mt-1 text-sm text-brand-body">{label}</div>
    </div>
  );
}
