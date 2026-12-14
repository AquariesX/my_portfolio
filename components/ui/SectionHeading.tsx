"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrambleText from "@/components/ui/ScrambleText";

type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
};

/** Consistent section header featuring matrix-decoded eyebrow and title reveal. */
export default function SectionHeading({
  label,
  title,
  subtitle,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="mb-12 sm:mb-14">
      <div className="flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-kiwi kiwi-glow" />
        <ScrambleText
          text={label}
          className="text-kiwi text-xs font-medium tracking-[0.22em] uppercase"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white"
      >
        <ScrambleText text={title} durationMs={650} />
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-3 max-w-2xl text-sm sm:text-base text-ash leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
        className="mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-kiwi via-kiwi/60 to-transparent"
      />
    </div>
  );
}
