import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Position in a grid; staggers the entry animation. */
  index?: number;
  className?: string;
};

export function FeatureCard({ icon: Icon, title, text, index = 0, className }: FeatureCardProps) {
  return (
    <Reveal
      delay={index * 0.06}
      className={cn(
        "rounded-2xl border border-brand-border bg-white p-6 shadow-soft transition-shadow hover:shadow-lift",
        className,
      )}
    >
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="mb-1.5 text-lg">{title}</h3>
      <p className="text-sm leading-relaxed text-brand-body">{text}</p>
    </Reveal>
  );
}
