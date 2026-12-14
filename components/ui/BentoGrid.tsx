import type { ReactNode } from "react";

type BentoGridProps = {
  children: ReactNode;
  className?: string;
};

/** Responsive 12-column asymmetric Bento Grid layout container. */
export default function BentoGrid({ children, className = "" }: BentoGridProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 ${className}`}
    >
      {children}
    </div>
  );
}
