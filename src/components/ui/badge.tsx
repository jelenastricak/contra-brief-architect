import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "danger";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "bg-slate-900 text-slate-50",
    success: "bg-emerald-600 text-emerald-50",
    warning: "bg-amber-500 text-amber-50",
    danger: "bg-rose-600 text-rose-50",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant!],
        className
      )}
      {...props}
    />
  );
}
