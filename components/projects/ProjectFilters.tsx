"use client";

import { motion } from "framer-motion";
import type { ProjectCategory } from "@/data/projects";

type ProjectFiltersProps = {
  categories: ("All" | ProjectCategory)[];
  selected: "All" | ProjectCategory;
  onSelect: (category: "All" | ProjectCategory) => void;
};

/** Animated category filter bar with neon-kiwi active indicator. */
export default function ProjectFilters({
  categories,
  selected,
  onSelect,
}: ProjectFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {categories.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat)}
            className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              active
                ? "text-night font-semibold"
                : "text-ash hover:text-white bg-night-200 border border-[rgba(137,233,0,0.15)] hover:border-[rgba(137,233,0,0.38)]"
            }`}
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {active && (
              <motion.span
                layoutId="projects-filter"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-kiwi kiwi-glow"
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
