"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Calendar, ExternalLink, CheckCircle } from "lucide-react";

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
    tech: ["Flutter", "Dart", "Next.js", "React", "Node.js", "Firebase", "MySQL", "Figma", "REST APIs"],
    current: true,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 bg-night-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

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
            {"// work_experience"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mt-2 mb-4">
            Experience
          </h2>
          <div className="h-px w-16 bg-kiwi rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-night-300 hidden sm:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative sm:pl-16"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-8 w-4 h-4 rounded-full bg-kiwi border-2 border-night-100 hidden sm:block kiwi-glow" />

              {/* Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-night-200 border border-night-300 card-glow transition-all duration-300 group">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-gray-100">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span
                          className="px-2 py-0.5 text-xs rounded-full bg-kiwi/15 text-kiwi border border-kiwi/30 animate-pulse-glow"
                          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-kiwi font-semibold text-lg">
                      <span>{exp.company}</span>
                      <ExternalLink size={14} className="text-gray-500" />
                    </div>
                  </div>

                  <div
                    className="flex flex-col gap-1.5 text-sm text-gray-500 sm:text-right flex-shrink-0"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin size={13} />
                      <span>{exp.location}</span>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded bg-night-300 border border-night-400 text-gray-400 w-fit sm:ml-auto">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <div className="space-y-2.5 mb-6">
                  {exp.responsibilities.map((item, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + j * 0.07, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={14}
                        className="text-kiwi flex-shrink-0 mt-0.5"
                      />
                      <span className="text-gray-400 text-sm leading-relaxed">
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
                      className="px-2.5 py-1 text-xs rounded-lg bg-night-300 border border-night-400 text-gray-400 hover:text-kiwi hover:border-kiwi/30 transition-all duration-200"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Education entry */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative sm:pl-16 mt-8"
          >
            <div className="absolute left-4 top-8 w-4 h-4 rounded-full bg-night-300 border-2 border-kiwi/40 hidden sm:block" />

            <div className="p-6 sm:p-8 rounded-2xl bg-night-200/60 border border-night-300 card-glow transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-100 mb-1">
                    BS Computer Science
                  </h3>
                  <p className="text-kiwi/80 font-medium">University Graduate</p>
                </div>
                <div
                  className="flex items-center gap-1.5 text-sm text-gray-500"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Calendar size={13} />
                  <span>2019 - 2023</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-3">
                Relevant coursework: Data Structures, Algorithms, Software Engineering,
                Database Systems, Computer Networks, Mobile Application Development.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
