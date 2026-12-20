import { cn } from "@/lib/cn";

export type BadgeVariant = "success" | "danger" | "warn" | "neutral" | "accent";

const variants: Record<BadgeVariant, string> = {
  // Small-text AA: status hues are darkened for text only (brand tokens unchanged).
  // success #166534 6.4:1 · danger #B91C1C 5.5:1 · warn #B45309 4.5:1 · accent #B0257F 5.4:1
  success: "bg-brand-success/10 text-[#166534] ring-brand-success/20",
  danger: "bg-brand-danger/10 text-[#B91C1C] ring-brand-danger/20",
  warn: "bg-brand-warn/10 text-[#B45309] ring-brand-warn/20",
  neutral: "bg-brand-tint text-brand-body ring-brand-border",
  accent: "bg-brand-accent/10 text-[#B0257F] ring-brand-accent/20",
};

const dots: Record<BadgeVariant, string> = {
  success: "bg-brand-success",
  danger: "bg-brand-danger",
  warn: "bg-brand-warn",
  neutral: "bg-brand-body/50",
  accent: "bg-brand-accent",
};

type BadgeProps = {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Badge({ variant = "neutral", dot = false, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        variants[variant],
        className,
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dots[variant])} aria-hidden />}
      {children}
    </span>
  );
}
