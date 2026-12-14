"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Wrench,
  X,
} from "lucide-react";
import { useProjectDrawer } from "@/components/projects/ProjectDrawerContext";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";

/** Slide-over project case-study drawer displaying overview, mockups, architecture, features, challenges, and actions. */
export default function ProjectCaseStudy() {
  const { activeProject, closeProject } = useProjectDrawer();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeProject) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [activeProject, closeProject]);

  return (
    <AnimatePresence>
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProject}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[rgba(137,233,0,0.22)] bg-night shadow-2xl shadow-black"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(137,233,0,0.15)] bg-night-100/95 px-5 py-4 sm:px-8 sm:py-5 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className="rounded-full border border-[rgba(137,233,0,0.3)] bg-kiwi/10 px-2.5 py-0.5 text-[11px] font-medium text-kiwi"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    {activeProject.category}
                  </span>
                  <span
                    className="text-[11px] text-ash"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    {activeProject.status}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="text-xl sm:text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProject}
                aria-label="Close case study drawer"
                className="rounded-xl border border-[rgba(137,233,0,0.2)] bg-night-200 p-2 text-ash hover:border-kiwi/50 hover:text-kiwi transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 space-y-8">
              {/* 1. Project Overview */}
              <section aria-labelledby="overview-heading" className="space-y-4">
                <h3
                  id="overview-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Sparkles size={13} />
                  01 // Project Overview
                </h3>

                <p className="text-sm sm:text-base text-ash leading-relaxed">
                  {activeProject.longDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night-200 p-3.5">
                    <p
                      className="text-[10px] uppercase tracking-wider text-ash/70"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      Role
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                      <UserCheck size={14} className="text-kiwi shrink-0" />
                      {activeProject.role}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night-200 p-3.5">
                    <p
                      className="text-[10px] uppercase tracking-wider text-ash/70"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      Status
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {activeProject.status}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night-200 p-3.5">
                    <p
                      className="text-[10px] uppercase tracking-wider text-ash/70"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {activeProject.duration ?? "Portfolio Showcase"}
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Visual Project Previews */}
              <section aria-labelledby="previews-heading" className="space-y-4">
                <h3
                  id="previews-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Layers size={13} />
                  02 // Visual Project Previews
                </h3>
                <ProjectGallery
                  key={activeProject.id}
                  category={activeProject.category}
                  projectTitle={activeProject.title}
                  screenshots={activeProject.screenshots}
                />
              </section>

              {/* 3. Technical Architecture */}
              <section aria-labelledby="architecture-heading" className="space-y-4">
                <h3
                  id="architecture-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Cpu size={13} />
                  03 // Technical Architecture
                </h3>
                <ArchitectureDiagram nodes={activeProject.architecture} />
              </section>

              {/* 4. Key Features */}
              <section aria-labelledby="features-heading" className="space-y-4">
                <h3
                  id="features-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <CheckCircle2 size={13} />
                  04 // Key Features
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {activeProject.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[rgba(137,233,0,0.14)] bg-night-200 p-3.5"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-kiwi shrink-0 mt-0.5"
                      />
                      <span className="text-xs sm:text-sm text-ash leading-relaxed">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Challenges & Solutions */}
              <section aria-labelledby="challenges-heading" className="space-y-4">
                <h3
                  id="challenges-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <ShieldAlert size={13} />
                  05 // Challenges &amp; Solutions
                </h3>

                <div className="space-y-3">
                  {activeProject.challenges.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night-200 p-4 space-y-2.5"
                    >
                      <div>
                        <span
                          className="text-[10px] uppercase tracking-wider text-amber-400"
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          Challenge
                        </span>
                        <p className="mt-1 text-sm text-white leading-relaxed">
                          {item.challenge}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[rgba(137,233,0,0.1)]">
                        <span
                          className="text-[10px] uppercase tracking-wider text-kiwi"
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          Solution
                        </span>
                        <p className="mt-1 text-sm text-ash leading-relaxed">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Technologies Used */}
              <section aria-labelledby="tech-heading" className="space-y-3">
                <h3
                  id="tech-heading"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-kiwi"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Wrench size={13} />
                  06 // Technologies Used
                </h3>

                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(137,233,0,0.2)] bg-night-100 px-3 py-1.5 text-xs font-medium text-white"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      <Code2 size={12} className="text-kiwi" />
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(137,233,0,0.15)] bg-night-100/95 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                {activeProject.githubUrl ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[rgba(137,233,0,0.3)] bg-night-200 px-4 py-2 text-xs font-medium text-kiwi hover:bg-kiwi/10 transition-colors"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    <Code2 size={14} />
                    GitHub Repository
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center gap-2 rounded-xl border border-[rgba(137,233,0,0.15)] bg-night-200 px-4 py-2 text-xs text-ash"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    <Lock size={13} className="text-kiwi" />
                    Private Repository
                  </span>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-kiwi px-4 py-2 text-xs font-bold text-night hover:bg-kiwi-light transition-colors"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={closeProject}
                className="rounded-xl border border-[rgba(137,233,0,0.2)] bg-night-200 px-4 py-2 text-xs font-medium text-white hover:border-kiwi/50 hover:text-kiwi transition-colors cursor-pointer"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                Close
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
