"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectCategory, ProjectScreenshot } from "@/data/projects";
import DeviceMockup from "@/components/projects/DeviceMockup";

type ProjectGalleryProps = {
  category: ProjectCategory;
  projectTitle: string;
  screenshots: ProjectScreenshot[];
};

/** Multi-screen preview gallery with slide navigation and indicator pills. */
export default function ProjectGallery({
  category,
  projectTitle,
  screenshots,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreenshot = screenshots[activeIndex] ?? screenshots[0];

  if (!activeScreenshot) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div className="space-y-4">
      <DeviceMockup
        category={category}
        projectTitle={projectTitle}
        screenshot={activeScreenshot}
      />

      {screenshots.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? "bg-kiwi text-night font-semibold"
                    : "bg-night-100 border border-[rgba(137,233,0,0.15)] text-ash hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                0{idx + 1} · {shot.title.split("&")[0].trim()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous preview"
              className="p-1.5 rounded-lg border border-[rgba(137,233,0,0.18)] bg-night-100 text-ash hover:text-kiwi hover:border-kiwi/45 transition-colors cursor-pointer"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next preview"
              className="p-1.5 rounded-lg border border-[rgba(137,233,0,0.18)] bg-night-100 text-ash hover:text-kiwi hover:border-kiwi/45 transition-colors cursor-pointer"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
