"use client";

import { useEffect, useRef } from "react";

/**
 * 3D perspective cyber-grid backdrop with animated neon floor lines,
 * horizon glow, and subtle mouse-reactive parallax spotlight.
 */
export default function CyberGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!rootRef.current) return;
      const xPct = (e.clientX / window.innerWidth) * 100;
      const yPct = (e.clientY / window.innerHeight) * 100;
      rootRef.current.style.setProperty("--cursor-x", `${xPct.toFixed(1)}%`);
      rootRef.current.style.setProperty("--cursor-y", `${yPct.toFixed(1)}%`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top subtle flat cyber grid */}
      <div className="absolute inset-0 grid-bg opacity-65" />

      {/* Interactive cursor ambient glow (desktop fine pointer) */}
      <div
        className="hidden md:block absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(650px circle at var(--cursor-x, 50%) var(--cursor-y, 40%), rgba(137, 233, 0, 0.08), transparent 65%)",
        }}
      />

      {/* Horizon radial bloom */}
      <div className="absolute inset-x-0 top-[28%] h-72 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(137,233,0,0.09)_0%,transparent_75%)]" />

      {/* Horizon scanline */}
      <div className="absolute inset-x-0 top-[46%] h-px bg-gradient-to-r from-transparent via-kiwi/35 to-transparent" />

      {/* Perspective 3D cyber grid floor */}
      <div
        className="absolute inset-x-[-20%] bottom-[-12%] top-[44%] overflow-hidden"
        style={{ perspective: "540px" }}
      >
        <div
          className="cyber-grid-floor h-[190%] w-full origin-top opacity-45 md:opacity-60"
          style={{
            transform: "rotateX(68deg)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.45) 75%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.45) 75%, transparent 100%)",
          }}
        />
      </div>

      {/* Animated diagonal light beams */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden">
        <div className="cyber-beam absolute top-1/4 left-0 h-[1px] w-72 bg-gradient-to-r from-transparent via-kiwi/60 to-transparent" />
        <div
          className="cyber-beam absolute top-2/3 left-0 h-[1px] w-56 bg-gradient-to-r from-transparent via-kiwi/40 to-transparent"
          style={{ animationDelay: "3.5s" }}
        />
      </div>

      {/* Vignette edge fade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#080A08_100%)]" />
    </div>
  );
}
