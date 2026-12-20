"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionShellProps = {
  id?: string;
  tint?: boolean;
  eyebrow?: string;
  heading?: React.ReactNode;
  subheading?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  children?: React.ReactNode;
};

export function SectionShell({
  id,
  tint = false,
  eyebrow,
  heading,
  subheading,
  align = "center",
  className,
  children,
}: SectionShellProps) {
  const reduce = useReducedMotion();
  const hasHeader = eyebrow || heading || subheading;

  return (
    <section
      id={id}
      className={cn("px-4 py-16 sm:px-6 sm:py-20 lg:py-28", tint ? "bg-brand-tint" : "bg-brand-surface", className)}
    >
      <div className="mx-auto max-w-6xl">
        {hasHeader && (
          <motion.header
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
              "mb-10 flex flex-col gap-4 sm:mb-14",
              align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl items-start",
            )}
          >
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {heading && <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{heading}</h2>}
            {subheading && <p className="text-base text-brand-body sm:text-lg">{subheading}</p>}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}
