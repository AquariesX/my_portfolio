"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Code2, Smartphone, Globe, Palette, GraduationCap, Briefcase } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "2+", icon: Briefcase },
  { label: "Projects Completed", value: "15+", icon: Code2 },
  { label: "Mobile Apps Built", value: "8+", icon: Smartphone },
  { label: "Web Platforms", value: "6+", icon: Globe },
];

const highlights = [
  {
    icon: GraduationCap,
    title: "BS Computer Science",
    description:
      "Solid academic foundation in software engineering principles, algorithms, and system design.",
  },
  {
    icon: Smartphone,
    title: "Flutter Expert",
    description:
      "2+ years building production Flutter apps with clean architecture, state management, and Firebase integration.",
  },
  {
    icon: Globe,
    title: "Full-Stack Web",
    description:
      "End-to-end web development using Next.js, React, Node.js, REST APIs, and MySQL.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Crafting pixel-perfect, accessible interfaces that users love - from wireframes to final implementation.",
  },
];

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-14">
      <span
        className="text-kiwi text-xs font-medium tracking-widest uppercase"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mt-2">
        {title}
      </h2>
      <div className="mt-4 h-px w-16 bg-kiwi rounded-full" />
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-24 bg-night-100 relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants}>
            <SectionHeader label="// about_me" title="Who I Am" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-gray-400 text-base leading-relaxed">
                Hey! I&apos;m{" "}
                <span className="text-kiwi font-semibold">Qasim</span>, a
                passionate software engineer based in Pakistan. I specialize in
                building high-performance Flutter mobile applications and
                full-stack web solutions that are both functional and beautiful.
              </p>
              <p className="text-gray-400 text-base leading-relaxed">
                With a{" "}
                <span className="text-gray-200 font-medium">
                  BS in Computer Science
                </span>{" "}
                and{" "}
                <span className="text-gray-200 font-medium">
                  2+ years of industry experience
                </span>{" "}
                at{" "}
                <span className="text-kiwi font-medium">RapidTechPro</span>, I&apos;ve
                worked across the full development lifecycle - from initial
                concept and UI/UX design to deployment and maintenance.
              </p>
              <p className="text-gray-400 text-base leading-relaxed">
                I thrive in fast-paced environments, love solving complex
                problems with clean code, and I&apos;m always exploring new
                technologies to sharpen my craft.
              </p>

              {/* Terminal-style info */}
              <div
                className="mt-8 p-5 rounded-xl bg-night-200 border border-night-300"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-2 text-xs text-gray-600">qasim@portfolio ~ $</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <p>
                    <span className="text-kiwi">const</span>{" "}
                    <span className="text-blue-400">name</span>{" "}
                    <span className="text-gray-500">=</span>{" "}
                    <span className="text-orange-400">&quot;Qasim Ali&quot;</span>
                  </p>
                  <p>
                    <span className="text-kiwi">const</span>{" "}
                    <span className="text-blue-400">role</span>{" "}
                    <span className="text-gray-500">=</span>{" "}
                    <span className="text-orange-400">&quot;Software Engineer&quot;</span>
                  </p>
                  <p>
                    <span className="text-kiwi">const</span>{" "}
                    <span className="text-blue-400">location</span>{" "}
                    <span className="text-gray-500">=</span>{" "}
                    <span className="text-orange-400">&quot;Mandi Bahauddin, PK&quot;</span>
                  </p>
                  <p>
                    <span className="text-kiwi">const</span>{" "}
                    <span className="text-blue-400">available</span>{" "}
                    <span className="text-gray-500">=</span>{" "}
                    <span className="text-kiwi">true</span>
                    <span className="text-gray-500">; </span>
                    <span className="text-gray-600">{"// open to work"}</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: stats + highlights */}
            <div className="space-y-8">
              {/* Stats grid */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-2 gap-4"
              >
                {stats.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="p-5 rounded-xl bg-night-200 border border-night-300 card-glow transition-all duration-300 group"
                  >
                    <Icon size={20} className="text-kiwi mb-3 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold text-gray-100 mb-1">
                      {value}
                    </div>
                    <div className="text-xs text-gray-500">{label}</div>
                  </div>
                ))}
              </motion.div>

              {/* Highlight cards */}
              <motion.div variants={itemVariants} className="space-y-3">
                {highlights.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-night-200 border border-night-300 card-glow transition-all duration-300 group"
                  >
                    <div className="p-2 rounded-lg bg-kiwi/10 border border-kiwi/20 flex-shrink-0 group-hover:bg-kiwi/15 transition-colors">
                      <Icon size={16} className="text-kiwi" />
                    </div>
                    <div>
                      <h4 className="text-gray-100 font-semibold text-sm mb-1">
                        {title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
