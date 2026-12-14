"use client";

import { useRef } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type CommonProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  strength?: number;
  maxOffset?: number;
  fullWidth?: boolean;
  "aria-label"?: string;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

type AnchorProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type MagneticButtonProps = ButtonProps | AnchorProps;

/**
 * Interactive CTA button/link that subtly pulls toward the cursor on pointer hover.
 * Automatically disables magnetic translation on touch pointers and reduced-motion.
 */
export default function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = "",
    style,
    strength = 0.28,
    maxOffset = 10,
    fullWidth = false,
    "aria-label": ariaLabel,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.4 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch" || !containerRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
    x.set(clampedX);
    y.set(clampedY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isAnchor = "href" in props && typeof props.href === "string";

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className={fullWidth ? "block w-full" : "inline-block"}
    >
      {isAnchor ? (
        <a
          href={props.href}
          target={props.target}
          rel={props.rel}
          onClick={props.onClick}
          aria-label={ariaLabel}
          className={className}
          style={style}
        >
          {children}
        </a>
      ) : (
        <button
          type={props.type ?? "button"}
          disabled={props.disabled}
          onClick={props.onClick}
          aria-label={ariaLabel}
          className={className}
          style={style}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
