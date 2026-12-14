"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/** Wraps the application with Framer Motion's reduced-motion policy. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
