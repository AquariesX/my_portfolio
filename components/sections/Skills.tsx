"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { ElementType } from "react";
import {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Palette,
  PlugZap,
  Server,
  Smartphone,
  Triangle,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

type SkillCategory =
  | "Mobile Development"
  | "Frontend Development"
  | "Backend Development"
  | "Databases"
  | "UI/UX Design"
  | "Tools & Technologies";

type Skill = {
  name: string;
  level: number;
  category: SkillCategory;
  shortCategory: string;
  icon: ElementType;
};

const skills: Skill[] = [
  {
    name: "Flutter",
    level: 95,
    category: "Mobile Development",
    shortCategory: "Mobile",
    icon: Smartphone,
  },
  {
    name: "Dart",
    level: 92,
    category: "Mobile Development",
    shortCategory: "Mobile",
    icon: Code2,
  },
  {
    name: "React.js",
    level: 85,
    category: "Frontend Development",
    shortCategory: "Frontend",
    icon: Atom,
  },
  {
    name: "Next.js",
    level: 82,
    category: "Frontend Development",
    shortCategory: "Frontend",
    icon: Triangle,
  },
  {
    name: "TypeScript",
    level: 80,
    category: "Frontend Development",
    shortCategory: "Language",
    icon: Braces,
  },
  {
    name: "JavaScript",
    level: 88,
    category: "Frontend Development",
    shortCategory: "Language",
    icon: FileCode2,
  },
  {
    name: "Firebase",
    level: 87,
    category: "Backend Development",
    shortCategory: "Backend",
    icon: Flame,
  },
  {
    name: "REST APIs",
    level: 90,
    category: "Backend Development",
    shortCategory: "Backend",
    icon: PlugZap,
  },
  {
    name: "Node.js",
    level: 72,
    category: "Backend Development",
    shortCategory: "Backend",
    icon: Server,
  },
  {
    name: "MySQL",
    level: 78,
    category: "Databases",
    shortCategory: "Database",
    icon: Database,
  },
  {
    name: "UI/UX Design",
    level: 80,
    category: "UI/UX Design",
    shortCategory: "Design",
    icon: Palette,
  },
  {
    name: "Git & GitHub",
    level: 88,
    category: "Tools & Technologies",
    shortCategory: "Tools",
    icon: GitBranch,
  },
];

const categories: ("All" | SkillCategory)[] = [
  "All",
  "Mobile Development",
  "Frontend Development",
  "Backend Development",
  "Databases",
  "UI/UX Design",
  "Tools & Technologies",
];

const ecosystemTags = [
  "Provider",
  "Bloc",
  "GetX",
  "Tailwind CSS",
  "Figma",
  "Postman",
  "VS Code",
  "Android Studio",
  "Supabase",
  "JWT",
  "Clean Architecture",
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCategory, setSelectedCategory] = useState<"All" | SkillCategory>("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-night relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="// tech_stack"
          title="Skills & Technologies"
          subtitle="Core technologies I use to ship cross-platform mobile apps, full-stack web applications, and polished interfaces."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? "text-night font-semibold"
                    : "text-ash hover:text-white bg-night-200/70 border border-[rgba(137,233,0,0.15)] hover:border-[rgba(137,233,0,0.35)]"
                }`}
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-kiwi kiwi-glow"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredSkills.map((skill, index) => {
            const SkillIcon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.45),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <SpotlightCard className="h-full">
                  <div className="p-5 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-kiwi/10 border border-[rgba(137,233,0,0.22)] text-kiwi group-hover:scale-105 transition-transform duration-200">
                          <SkillIcon size={21} />
                        </div>
                        <span
                          className="rounded-md border border-[rgba(137,233,0,0.18)] bg-night-100 px-2.5 py-1 text-[10px] uppercase tracking-wider text-ash"
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          {skill.shortCategory}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-white group-hover:text-kiwi transition-colors">
                        {skill.name}
                      </h3>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-ash/70">Proficiency</span>
                        <span
                          className="text-kiwi font-medium tabular-nums"
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-night-100 border border-[rgba(137,233,0,0.1)] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 0.9,
                            delay: 0.2 + index * 0.04,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-kiwi-dark via-kiwi to-kiwi-light"
                        />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Ecosystem & Workflow Tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-12 rounded-2xl border border-[rgba(137,233,0,0.15)] bg-night-100/70 p-5 sm:p-6"
        >
          <p
            className="mb-3.5 text-center text-[11px] uppercase tracking-[0.2em] text-ash/80"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {"// supporting_tools_&_architecture"}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {ecosystemTags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 text-xs rounded-full bg-night-200 border border-[rgba(137,233,0,0.15)] text-ash hover:text-kiwi hover:border-kiwi/45 transition-all duration-200 cursor-default"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
