"use client";

import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotlightSize?: number;
  spotlightColor?: string;
  onClick?: () => void;
};

/**
 * Interactive card surface with a cursor-tracking #89E900 radial spotlight.
 * Updates CSS custom properties directly on the DOM node to avoid re-renders
 * and disables pointer tracking on touch devices.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightSize = 360,
  spotlightColor = "rgba(137, 233, 0, 0.14)",
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden rounded-2xl bg-night-200 border border-[rgba(137,233,0,0.15)] transition-colors duration-300 hover:border-[rgba(137,233,0,0.42)] ${className}`}
    >
      {/* Surface radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(${spotlightSize}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor}, transparent 70%)`,
        }}
      />

      {/* Crisp border highlight mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          padding: "1px",
          background: `radial-gradient(${Math.round(spotlightSize * 0.72)}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(137, 233, 0, 0.55), transparent 65%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
