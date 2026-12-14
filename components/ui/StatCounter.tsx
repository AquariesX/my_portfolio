"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

type StatCounterProps = {
  target: number;
  suffix?: string;
  padZero?: boolean;
};

/** Spring-animated numeric counter that starts from 0 once visible in viewport. */
export default function StatCounter({
  target,
  suffix = "+",
  padZero = false,
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const formattedTarget = padZero
    ? String(target).padStart(2, "0")
    : String(target);

  const [display, setDisplay] = useState(
    shouldReduceMotion ? formattedTarget : "0"
  );
  const startedRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion || !isInView || startedRef.current) return;
    startedRef.current = true;

    const controls = animate(motionValue, target, {
      type: "spring",
      stiffness: 75,
      damping: 18,
      mass: 0.9,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplay(padZero ? String(rounded).padStart(2, "0") : String(rounded));
      },
    });

    return () => controls.stop();
  }, [isInView, motionValue, padZero, shouldReduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {shouldReduceMotion ? formattedTarget : display}
      <span className="text-kiwi">{suffix}</span>
    </span>
  );
}
