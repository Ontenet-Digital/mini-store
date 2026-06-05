"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", className, children, disabled, ...props },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-inter font-semibold rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--accent] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

    const variants = {
      primary:
        "bg-[--accent] text-white hover:bg-[--accent-hover] shadow-sm",
      secondary:
        "border border-[--border] text-[--text-primary] bg-white hover:bg-[--bg-muted]",
      ghost:
        "text-[--text-secondary] hover:text-[--text-primary] hover:bg-[--bg-muted]",
      destructive:
        "text-[--error] hover:bg-red-50",
    };

    const sizes = {
      sm: "text-xs px-3 py-2",
      md: "text-sm px-5 py-2.5",
      lg: "text-sm px-6 py-3",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
