import { cn } from "@/lib/cn";
import type { ElementType, ReactNode } from "react";

type CardProps = {
  as?: ElementType;
  hover?: boolean;
  className?: string;
  children: ReactNode;
};

/** Elevated surface card with a subtle border that brightens on hover. */
export default function Card({
  as: Comp = "div",
  hover = false,
  className,
  children,
}: CardProps) {
  return (
    <Comp
      className={cn(
        "rounded-card border border-line bg-surface",
        hover && "transition-colors duration-300 hover:border-line-strong",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
