"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoCard({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  colSpan = 1,
  rowSpan = 1,
}: {
  name: string;
  className?: string;
  background?: ReactNode;
  Icon?: React.ElementType;
  description: string;
  href?: string;
  cta?: string;
  colSpan?: number;
  rowSpan?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true }}
      className={cn(
        "group relative overflow-hidden rounded-3xl",
        "bg-card border border-white/5",
        "p-6 transition-all duration-300",
        "hover:bg-card-hover hover:border-white/10 hover:glow-green-sm",
        colSpan === 2 && "md:col-span-2",
        colSpan === 3 && "lg:col-span-3",
        rowSpan === 2 && "md:row-span-2",
        className
      )}
    >
      {background && (
        <div className="absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-50">
          {background}
        </div>
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          {Icon && (
            <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          )}
          <h3 className="mb-2 text-xl font-semibold text-white">{name}</h3>
          <p className="text-sm text-muted leading-relaxed">{description}</p>
        </div>
        {cta && href && (
          <a
            href={href}
            className="mt-4 inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {cta}
            <svg
              className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        )}
      </div>
    </motion.div>
  );
}
