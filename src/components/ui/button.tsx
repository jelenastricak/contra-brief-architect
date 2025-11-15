import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-500",
      secondary:
        "bg-slate-900 text-slate-100 hover:bg-slate-800 focus-visible:ring-slate-800",
      outline:
        "border border-slate-300 text-slate-900 bg-white hover:bg-slate-50 focus-visible:ring-slate-400",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant!], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
