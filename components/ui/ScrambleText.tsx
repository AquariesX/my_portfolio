"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

type ScrambleTextProps = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  durationMs?: number;
};

/**
 * Matrix-style character scramble reveal triggered once when scrolled into view.
 * Preserves full screen-reader accessibility and respects prefers-reduced-motion.
 */
export default function ScrambleText({
  text,
  className = "",
  style,
  durationMs = 750,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current || shouldReduceMotion) {
      return;
    }

    hasAnimatedRef.current = true;
    const totalFrames = Math.max(12, Math.round(durationMs / 32));
    let frame = 0;
    let rafId = 0;
    let lastTick = performance.now();

    const step = (now: number) => {
      if (now - lastTick >= 32) {
        lastTick = now;
        frame += 1;
        const progress = frame / totalFrames;
        const resolvedCount = Math.floor(progress * text.length);

        const next = text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < resolvedCount) return char;
            return GLYPHS[(idx + frame * 3) % GLYPHS.length];
          })
          .join("");

        setDisplayText(next);

        if (frame >= totalFrames) {
          setDisplayText(text);
          return;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, shouldReduceMotion, text, durationMs]);

  return (
    <span ref={ref} className={`inline-block ${className}`} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shouldReduceMotion ? text : displayText}</span>
    </span>
  );
}
