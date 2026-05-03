"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import type { ElementType } from "react";
import { ExternalLink, Code2, Smartphone, Globe, Brain, ShoppingBag, Stethoscope, Scissors } from "lucide-react";

type Project = {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  icon: ElementType;
  type: "Mobile" | "Web" | "AI";
  color: string;
  github?: string;
  demo?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Stitcho Tailoring App",
    description: "Custom tailoring management app connecting customers with tailors for measurements, orders, and delivery tracking.",
    longDescription:
      "A full-featured Flutter mobile app for on-demand tailoring services. Features include customer onboarding, tailor profiles, measurement capture, order tracking, push notifications, and in-app payments.",
    tech: ["Flutter", "Dart", "Firebase", "Provider", "Google Maps"],
    icon: Scissors,
    type: "Mobile",
    color: "from-blue-500/20 to-purple-500/20",
    featured: true,
  },
  {
    title: "AI Skincare Analysis",
    description: "AI-powered skincare app that analyzes facial images to detect skin conditions and recommend personalized products.",
    longDescription:
      "Leverages machine learning models to analyze skin type, detect conditions like acne or dryness, and provide data-driven product recommendations. Built with Flutter frontend and Python ML backend.",
    tech: ["Flutter", "Python", "TensorFlow", "REST API", "Firebase"],
    icon: Brain,
    type: "AI",
    color: "from-pink-500/20 to-rose-500/20",
    featured: true,
  },
  {
    title: "E-commerce Handcraft Store",
    description: "Full-stack e-commerce platform for handcrafted products with admin dashboard, cart, and payment integration.",
    longDescription:
      "A complete e-commerce solution built with Next.js and MySQL. Includes product catalog, shopping cart, checkout with Stripe, order management, and a full-featured admin panel for inventory control.",
    tech: ["Next.js", "TypeScript", "MySQL", "Tailwind CSS", "Stripe"],
    icon: ShoppingBag,
    type: "Web",
    color: "from-orange-500/20 to-amber-500/20",
    featured: true,
  },
  {
    title: "Medicare AI Prediction",
    description: "AI-powered disease prediction system that analyzes patient symptoms and medical history to suggest potential diagnoses.",
    longDescription:
      "A healthcare platform combining machine learning with a clean Next.js interface. Doctors and patients input symptoms, and the model predicts likely conditions with confidence scores and suggested next steps.",
    tech: ["Next.js", "Python", "scikit-learn", "MySQL", "REST API"],
    icon: Stethoscope,
    type: "AI",
    color: "from-teal-500/20 to-green-500/20",
    featured: true,
  },
];

const typeColors: Record<string, string> = {
  Mobile: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Web: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  AI: "text-kiwi bg-kiwi/10 border-kiwi/20",
};

const typeIcons: Record<string, ElementType> = {
  Mobile: Smartphone,
  Web: Globe,
  AI: Brain,
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="py-24 bg-night relative overflow-hidden">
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
            {"// featured_projects"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mt-2 mb-4">
            What I&apos;ve Built
          </h2>
          <div className="h-px w-16 bg-kiwi rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 gap-6"
        >
          {projects.map((project) => {
            const TypeIcon = typeIcons[project.type];
            const ProjectIcon = project.icon;

            return (
              <motion.div
                key={project.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-2xl bg-night-200 border border-night-300 card-glow transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Gradient accent */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_50%_0%,rgba(137,233,0,0.05),transparent_60%)]" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-night-300 border border-night-400 group-hover:border-kiwi/30 transition-colors">
                      <ProjectIcon size={22} className="text-kiwi" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border ${typeColors[project.type]}`}
                    >
                      <TypeIcon size={11} />
                      {project.type}
                    </span>
                  </div>

                  {/* Title & description */}
                  <h3 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-kiwi transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-xs rounded bg-night-300 border border-night-400 text-gray-500 group-hover:border-kiwi/20 transition-colors"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-night-300">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-gray-500 hover:text-kiwi transition-colors text-xs"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        <Code2 size={14} />
                        Code
                      </a>
                    ) : (
                      <span
                        className="flex items-center gap-1.5 text-gray-600 text-xs cursor-default"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        <Code2 size={14} />
                        Private
                      </span>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-gray-500 hover:text-kiwi transition-colors text-xs ml-auto"
                        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                    <span className="ml-auto text-kiwi/60 text-xs group-hover:text-kiwi transition-colors">
                      View Details
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 text-sm mb-4">
            Want to see more? Check out my GitHub for additional projects.
          </p>
          <a
            href="https://github.com/qasimali09810"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-kiwi/40 text-kiwi text-sm rounded-lg hover:bg-kiwi/10 hover:border-kiwi transition-all duration-200 hover:scale-105"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <Code2 size={16} />
            View GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
