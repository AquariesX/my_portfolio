"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Calendar, ExternalLink, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

const experiences = [
  {
    company: "RapidTechPro",
    role: "Software Engineer",
    type: "Full-time",
    period: "2023 - Present",
    location: "Mandi Bahauddin, Punjab, Pakistan",
    description:
      "Working as a full-stack software engineer, leading mobile and web development projects from design to delivery.",
    responsibilities: [
      "Architecting and building cross-platform Flutter apps with clean architecture, BLoC/Provider state management, and REST API integration",
      "Developing full-stack web solutions using Next.js, React, and Node.js with MySQL databases",
      "Designing RESTful APIs and integrating third-party services including Firebase, payment gateways, and geolocation APIs",
      "Creating wireframes, prototypes, and polished UI/UX designs using Figma for mobile and web platforms",
      "Collaborating with cross-functional teams following Agile/Scrum methodologies",
      "Conducting code reviews, performance optimization, and maintaining CI/CD pipelines",
    ],
    tech: [
      "Flutter",
      "Dart",
      "Next.js",
      "React",
      "Node.js",
      "Firebase",
      "MySQL",
      "Figma",
      "REST APIs",
    ],
    current: true,
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="py-24 bg-night-100 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading label="// work_experience" title="Experience" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[rgba(137,233,0,0.2)] hidden sm:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative sm:pl-16"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-8 w-4 h-4 rounded-full bg-kiwi border-2 border-night-100 hidden sm:block kiwi-glow" />

              <SpotlightCard>
                <div className="p-6 sm:p-8">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span
                            className="px-2.5 py-0.5 text-xs rounded-full bg-kiwi/15 text-kiwi border border-kiwi/30 animate-pulse-glow"
                            style={{
                              fontFamily: "var(--font-jetbrains), monospace",
                            }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-kiwi font-semibold text-lg">
                        <span>{exp.company}</span>
                        <ExternalLink size={14} className="text-ash/70" />
                      </div>
                    </div>

                    <div
                      className="flex flex-col gap-1.5 text-xs sm:text-sm text-ash sm:text-right shrink-0"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      <div className="flex items-center gap-1.5 sm:justify-end">
                        <Calendar size={13} className="text-kiwi" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:justify-end">
                        <MapPin size={13} className="text-kiwi" />
                        <span>{exp.location}</span>
                      </div>
                      <span className="text-xs px-2.5 py-0.5 rounded bg-night-100 border border-[rgba(137,233,0,0.15)] text-ash w-fit sm:ml-auto">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-ash text-sm sm:text-base leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="space-y-2.5 mb-6">
                    {exp.responsibilities.map((item, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + j * 0.06, duration: 0.4 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle
                          size={15}
                          className="text-kiwi shrink-0 mt-0.5"
                        />
                        <span className="text-ash text-sm leading-relaxed">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-lg bg-night-100 border border-[rgba(137,233,0,0.15)] text-ash hover:text-kiwi hover:border-kiwi/35 transition-all duration-200"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* Education entry */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative sm:pl-16 mt-8"
          >
            <div className="absolute left-4 top-8 w-4 h-4 rounded-full bg-night-200 border-2 border-kiwi/50 hidden sm:block" />

            <SpotlightCard>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                      BS Computer Science
                    </h3>
                    <p className="text-kiwi font-medium text-sm sm:text-base">
                      University Graduate
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-sm text-ash"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    <Calendar size={13} className="text-kiwi" />
                    <span>2019 - 2023</span>
                  </div>
                </div>
                <p className="text-ash text-sm leading-relaxed mt-3">
                  Relevant coursework: Data Structures, Algorithms, Software
                  Engineering, Database Systems, Computer Networks, Mobile
                  Application Development.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
