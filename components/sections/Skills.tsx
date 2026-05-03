"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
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

type Skill = {
  name: string;
  level: number;
  category: string;
  icon: ElementType;
};

const skills: Skill[] = [
  { name: "Flutter", level: 95, category: "Mobile", icon: Smartphone },
  { name: "Dart", level: 92, category: "Mobile", icon: Code2 },
  { name: "React.js", level: 85, category: "Frontend", icon: Atom },
  { name: "Next.js", level: 82, category: "Frontend", icon: Triangle },
  { name: "TypeScript", level: 80, category: "Language", icon: Braces },
  { name: "JavaScript", level: 88, category: "Language", icon: FileCode2 },
  { name: "Firebase", level: 87, category: "Backend", icon: Flame },
  { name: "MySQL", level: 78, category: "Database", icon: Database },
  { name: "REST APIs", level: 90, category: "Backend", icon: PlugZap },
  { name: "UI/UX Design", level: 80, category: "Design", icon: Palette },
  { name: "Git & GitHub", level: 88, category: "Tools", icon: GitBranch },
  { name: "Node.js", level: 72, category: "Backend", icon: Server },
];

const categoryColors: Record<string, string> = {
  Mobile: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Frontend: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  Backend: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  Language: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  Database: "text-red-400 bg-red-400/10 border-red-400/20",
  Design: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  Tools: "text-teal-400 bg-teal-400/10 border-teal-400/20",
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.85, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="py-24 bg-night relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="text-kiwi text-xs font-medium tracking-widest uppercase"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {"// tech_stack"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mt-2 mb-4">
            Skills & Technologies
          </h2>
          <div className="h-px w-16 bg-kiwi rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {skills.map((skill) => {
            const SkillIcon = skill.icon;

            return (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative p-5 rounded-xl bg-night-200 border border-night-300 card-glow transition-all duration-300 cursor-default overflow-hidden"
            >
              {/* Glow accent on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_50%_0%,rgba(137,233,0,0.06),transparent_60%)]" />

              <div className="relative z-10">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-kiwi/10 border border-kiwi/20 text-kiwi">
                  <SkillIcon size={20} />
                </div>
                <div className="text-gray-100 font-semibold text-sm mb-1">
                  {skill.name}
                </div>
                <div
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs border mb-3 ${categoryColors[skill.category] ?? "text-gray-400 bg-gray-400/10 border-gray-400/20"}`}
                >
                  {skill.category}
                </div>

                {/* Progress bar */}
                <div className="h-1 w-full bg-night-300 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    className="h-full bg-kiwi rounded-full"
                  />
                </div>
                <div
                  className="text-right text-xs text-gray-600 mt-1"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {skill.level}%
                </div>
              </div>
            </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom skill tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 flex flex-wrap gap-2 justify-center"
        >
          {[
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
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs rounded-full bg-night-200 border border-night-300 text-gray-500 hover:text-kiwi hover:border-kiwi/30 transition-all duration-200 cursor-default"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
