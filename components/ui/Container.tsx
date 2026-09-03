import { cn } from "@/lib/cn";
import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

/** Centred page container — max 1200px with responsive gutters. */
export default function Container({
  as: Comp = "div",
  className,
  children,
  id,
}: ContainerProps) {
  return (
    <Comp
      id={id}
      className={cn("mx-auto w-full max-w-page px-5 sm:px-8 lg:px-6", className)}
    >
      {children}
    </Comp>
  );
}
