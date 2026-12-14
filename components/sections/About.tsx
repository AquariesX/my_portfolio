"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Globe,
  GraduationCap,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import BentoGrid from "@/components/ui/BentoGrid";
import InteractiveTerminal from "@/components/ui/InteractiveTerminal";
import LiveClock from "@/components/ui/LiveClock";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import StatCounter from "@/components/ui/StatCounter";

const stats = [
  { label: "Years Experience", value: 2, padZero: true, icon: Briefcase },
  { label: "Projects Completed", value: 15, padZero: false, icon: Code2 },
  { label: "Mobile Apps Built", value: 8, padZero: true, icon: Smartphone },
  { label: "Web Platforms", value: 6, padZero: true, icon: Globe },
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

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="about" className="py-24 bg-night-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading label="// about_me" title="Who I Am" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <BentoGrid>
            {/* Card 1: Developer Introduction (Large Asymmetric Card) */}
            <motion.div
              variants={cardVariants}
              className="md:col-span-2 lg:col-span-7"
            >
              <SpotlightCard className="h-full bg-gradient-to-br from-night-200 via-night-200 to-night-100">
                <div className="p-6 sm:p-8 flex flex-col justify-between h-full gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border border-[rgba(137,233,0,0.2)] bg-kiwi/10 px-3 py-1 text-[11px] font-medium text-kiwi"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        <Sparkles size={12} />
                        DEVELOPER PROFILE
                      </span>
                      <span
                        className="text-xs text-ash/70"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        Qasim Ali · RapidTechPro
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
                      Building high-performance{" "}
                      <span className="text-kiwi">Flutter</span> apps &amp;
                      scalable{" "}
                      <span className="text-kiwi">Full-Stack Web</span>{" "}
                      products.
                    </h3>

                    <div className="space-y-3 text-sm sm:text-base text-ash leading-relaxed">
                      <p>
                        Hey! I&apos;m{" "}
                        <span className="text-white font-semibold">Qasim</span>,
                        a passionate software engineer based in Pakistan. I
                        specialize in building high-performance Flutter mobile
                        applications and full-stack web solutions that are both
                        functional and beautiful.
                      </p>
                      <p>
                        With a{" "}
                        <span className="text-white font-medium">
                          BS in Computer Science
                        </span>{" "}
                        and{" "}
                        <span className="text-white font-medium">
                          2+ years of industry experience
                        </span>{" "}
                        at{" "}
                        <span className="text-kiwi font-medium">
                          RapidTechPro
                        </span>
                        , I&apos;ve worked across the full development lifecycle
                        - from initial concept and UI/UX design to deployment
                        and maintenance.
                      </p>
                      <p>
                        I thrive in fast-paced environments, love solving
                        complex problems with clean code, and I&apos;m always
                        exploring new technologies to sharpen my craft.
                      </p>
                    </div>
                  </div>

                  {/* Key Development Pillars */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-[rgba(137,233,0,0.12)]">
                    {highlights.map(({ icon: Icon, title, description }) => (
                      <div
                        key={title}
                        className="flex items-start gap-3 rounded-xl bg-night-100/80 border border-[rgba(137,233,0,0.12)] p-3.5 transition-colors hover:border-[rgba(137,233,0,0.3)]"
                      >
                        <div className="p-2 rounded-lg bg-kiwi/10 border border-kiwi/20 shrink-0">
                          <Icon size={15} className="text-kiwi" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-white font-semibold text-xs sm:text-sm mb-0.5">
                            {title}
                          </h4>
                          <p className="text-ash text-xs leading-relaxed">
                            {description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Right Column Top Stack: Availability + Live Clock */}
            <div className="md:col-span-2 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
              {/* Card 4 (Availability Status) */}
              <motion.div variants={cardVariants}>
                <SpotlightCard className="h-full bg-gradient-to-br from-kiwi/[0.08] via-night-200 to-night-200">
                  <div className="p-5 sm:p-6 flex flex-col justify-between h-full gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="inline-flex items-center gap-2.5 rounded-full border border-kiwi/35 bg-kiwi/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-kiwi kiwi-glow"
                        style={{
                          fontFamily: "var(--font-jetbrains), monospace",
                        }}
                      >
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-kiwi opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-kiwi" />
                        </span>
                        AVAILABLE FOR WORK
                      </div>
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById("contact")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1 text-xs text-ash hover:text-kiwi transition-colors"
                        style={{
                          fontFamily: "var(--font-jetbrains), monospace",
                        }}
                      >
                        Hire
                        <ArrowUpRight size={14} />
                      </a>
                    </div>

                    <div>
                      <p className="text-base font-semibold text-white">
                        Open to new opportunities
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-ash leading-relaxed">
                        Available for Flutter mobile apps, full-stack Next.js
                        builds, and product UI/UX collaborations.
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>

              {/* Card 3: Live Local Time Widget */}
              <motion.div variants={cardVariants}>
                <SpotlightCard className="h-full">
                  <LiveClock />
                </SpotlightCard>
              </motion.div>
            </div>

            {/* Card 2: Interactive Developer Terminal */}
            <motion.div
              variants={cardVariants}
              className="md:col-span-2 lg:col-span-7"
            >
              <SpotlightCard className="h-full bg-[#0A0D0A]">
                <InteractiveTerminal />
              </SpotlightCard>
            </motion.div>

            {/* Card 5: Animated Statistics (2x2 high-contrast counter cards) */}
            <motion.div
              variants={cardVariants}
              className="md:col-span-2 lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5"
            >
              {stats.map(({ label, value, padZero, icon: Icon }) => (
                <SpotlightCard key={label} className="h-full">
                  <div className="p-5 flex flex-col justify-between h-full min-h-[148px]">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-kiwi/10 border border-[rgba(137,233,0,0.2)] text-kiwi group-hover:scale-105 transition-transform">
                        <Icon size={18} />
                      </div>
                      <span
                        className="text-[10px] uppercase tracking-widest text-ash/60"
                        style={{
                          fontFamily: "var(--font-jetbrains), monospace",
                        }}
                      >
                        metric
                      </span>
                    </div>

                    <div className="mt-4">
                      <div
                        className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
                        style={{
                          fontFamily: "var(--font-jetbrains), monospace",
                        }}
                      >
                        <StatCounter target={value} padZero={padZero} />
                      </div>
                      <div className="mt-1 text-xs sm:text-sm text-ash">
                        {label}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </motion.div>
          </BentoGrid>
        </motion.div>
      </div>
    </section>
  );
}
