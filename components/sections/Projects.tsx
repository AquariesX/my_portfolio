"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Code2 } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  projectsData,
  type ProjectCategory,
} from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import { useProjectDrawer } from "@/components/projects/ProjectDrawerContext";
import ProjectFilters from "@/components/projects/ProjectFilters";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const { openProject } = useProjectDrawer();

  const visibleProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-night relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            label="// featured_projects"
            title="What I've Built"
            subtitle="Interactive case studies covering architecture, device previews, and engineering decisions across mobile, web, and AI."
          />

          <div className="lg:mb-14">
            <ProjectFilters
              categories={PROJECT_CATEGORIES}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>
        </div>

        {/* Animated Project Grid */}
        <motion.div layout className="grid sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewDetails={openProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Profile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-ash text-sm mb-5">
            Want to see more? Check out my GitHub for additional projects.
          </p>
          <MagneticButton
            href="https://github.com/qasimali09810"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[rgba(137,233,0,0.35)] bg-night-200 text-kiwi text-sm font-semibold rounded-xl hover:bg-kiwi/10 hover:border-kiwi transition-all duration-200 kiwi-glow-hover"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <Code2 size={16} />
            View GitHub Profile
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
