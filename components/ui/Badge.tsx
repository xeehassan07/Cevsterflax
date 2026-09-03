import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type BadgeProps = {
  variant?: "success" | "danger" | "neutral" | "brand";
  className?: string;
  children: ReactNode;
};

const variants = {
  success: "bg-brand/10 text-brand border-brand/20",
  danger: "bg-danger/10 text-danger border-danger/20",
  neutral: "bg-surface-2 text-ink-muted border-line",
  brand: "bg-brand text-white border-brand",
};

/** Small pill for change values, labels, and status. */
export default function Badge({
  variant = "neutral",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-small font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
