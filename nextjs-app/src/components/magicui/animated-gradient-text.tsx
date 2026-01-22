"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function AnimatedGradientText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline animate-gradient bg-gradient-to-r from-[#2ecc71] via-[#27ae60] to-[#2ecc71] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent",
        className
      )}
      style={{ "--bg-size": "400%" } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
