"use client";

import type { ElementType } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  Code2,
  ExternalLink,
  Globe,
  Lock,
  Scissors,
  ShoppingBag,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/projects";
import SpotlightCard from "@/components/ui/SpotlightCard";

const projectIconMap: Record<string, ElementType> = {
  stitcho: Scissors,
  "ai-skincare": Brain,
  "handcraft-store": ShoppingBag,
  "medicare-ai": Stethoscope,
};

const categoryIconMap: Record<ProjectCategory, ElementType> = {
  "Mobile / Flutter": Smartphone,
  "Full-Stack Web": Globe,
  "AI / ML": Brain,
};

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
  onViewDetails: (project: ProjectItem) => void;
};

/** Interactive project summary card with hover preview and case-study trigger. */
export default function ProjectCard({
  project,
  index,
  onViewDetails,
}: ProjectCardProps) {
  const ProjectIcon = projectIconMap[project.id] ?? Code2;
  const CategoryIcon = categoryIconMap[project.category];
  const primaryScreen = project.screenshots[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <SpotlightCard className="h-full flex flex-col">
        <div className="flex flex-col h-full">
          {/* Preview Header */}
          <div className="relative h-44 overflow-hidden border-b border-[rgba(137,233,0,0.12)] bg-night-100">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} transition-transform duration-500 group-hover:scale-105`}
            />
            <div className="absolute inset-0 grid-bg opacity-60 transition-transform duration-500 group-hover:scale-105" />

            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[10px] tracking-[0.2em] text-kiwi/85 uppercase"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {project.previewTag}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border border-[rgba(137,233,0,0.28)] bg-kiwi/10 text-kiwi">
                  <CategoryIcon size={11} />
                  {project.category}
                </span>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="p-3.5 rounded-2xl bg-night-200/90 border border-[rgba(137,233,0,0.25)] text-kiwi transition-transform duration-300 group-hover:scale-110 kiwi-glow">
                  <ProjectIcon size={26} />
                </div>

                {primaryScreen && (
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {primaryScreen.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-night-200/85 border border-[rgba(137,233,0,0.15)] px-2 py-0.5 text-[10px] text-ash"
                        style={{
                          fontFamily: "var(--font-jetbrains), monospace",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card Content */}
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-kiwi transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-ash text-sm leading-relaxed mb-5 flex-grow">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-md bg-night-100 border border-[rgba(137,233,0,0.15)] text-ash group-hover:border-[rgba(137,233,0,0.3)] transition-colors"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-3 pt-4 border-t border-[rgba(137,233,0,0.12)]">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ash hover:text-kiwi transition-colors text-xs"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Code2 size={14} />
                  Code
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 text-ash/70 text-xs"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <Lock size={13} />
                  Private
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ash hover:text-kiwi transition-colors text-xs"
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}

              <button
                type="button"
                onClick={() => onViewDetails(project)}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-kiwi/90 hover:text-kiwi transition-colors cursor-pointer"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                View Details
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
