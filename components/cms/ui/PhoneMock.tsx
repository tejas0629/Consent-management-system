import { cn } from "@/lib/cn";

type PhoneMockProps = {
  className?: string;
  screenClassName?: string;
  children: React.ReactNode;
};

export function PhoneMock({ className, screenClassName, children }: PhoneMockProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[300px] rounded-[2.5rem] bg-brand-ink p-2.5 shadow-lift",
        className,
      )}
    >
      <div className="absolute left-1/2 top-4 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-brand-ink" aria-hidden />
      <div className={cn("relative aspect-[9/19] overflow-y-auto rounded-[2rem] bg-white pt-9", screenClassName)}>
        {children}
      </div>
    </div>
  );
}
