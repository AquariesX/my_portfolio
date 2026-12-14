"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import { projectsData, type ProjectItem } from "@/data/projects";

type ProjectDrawerContextValue = {
  activeProject: ProjectItem | null;
  openProjectById: (id: string) => void;
  openProject: (project: ProjectItem) => void;
  closeProject: () => void;
};

const ProjectDrawerContext = createContext<ProjectDrawerContextValue | null>(
  null
);

/** Provides global open/close control for the project case-study drawer. */
export function ProjectDrawerProvider({ children }: { children: ReactNode }) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const openProjectById = useCallback((id: string) => {
    const match = projectsData.find((p) => p.id === id) ?? null;
    if (match) setActiveProject(match);
  }, []);

  const openProject = useCallback((project: ProjectItem) => {
    setActiveProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <ProjectDrawerContext.Provider
      value={{ activeProject, openProjectById, openProject, closeProject }}
    >
      {children}
    </ProjectDrawerContext.Provider>
  );
}

export function useProjectDrawer() {
  const ctx = useContext(ProjectDrawerContext);
  if (!ctx) {
    throw new Error(
      "useProjectDrawer must be used inside ProjectDrawerProvider"
    );
  }
  return ctx;
}
