"use client";

import { Brain, Globe, ImageOff, Smartphone } from "lucide-react";
import type { ProjectCategory, ProjectScreenshot } from "@/data/projects";

type DeviceMockupProps = {
  category: ProjectCategory;
  projectTitle: string;
  screenshot: ProjectScreenshot;
};

function PlaceholderContent({
  screenshot,
  projectTitle,
}: {
  screenshot: ProjectScreenshot;
  projectTitle: string;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5 bg-gradient-to-br from-night-100 via-[#0C110C] to-night text-left">
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(137,233,0,0.25)] bg-kiwi/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-kiwi"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          <ImageOff size={11} />
          Screenshot Placeholder
        </span>
        <span
          className="text-[10px] text-ash/60 truncate"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {projectTitle}
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        <p className="text-sm sm:text-base font-semibold text-white">
          {screenshot.title}
        </p>
        <p className="text-xs text-ash leading-relaxed">{screenshot.caption}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {screenshot.highlights.map((item) => (
            <span
              key={item}
              className="rounded-md border border-[rgba(137,233,0,0.18)] bg-night-200 px-2 py-0.5 text-[10px] text-kiwi/90"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div
        className="rounded-lg border border-dashed border-[rgba(137,233,0,0.22)] bg-night/70 px-3 py-2 text-[11px] text-ash/80 break-all"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        Asset slot: <span className="text-kiwi">public{screenshot.assetPath}</span>
      </div>
    </div>
  );
}

/**
 * Renders category-appropriate device/interface frames:
 * iPhone frame for Mobile/Flutter, Browser window for Full-Stack Web,
 * and Telemetry/Model panel for AI/ML.
 */
export default function DeviceMockup({
  category,
  projectTitle,
  screenshot,
}: DeviceMockupProps) {
  if (category === "Mobile / Flutter") {
    return (
      <div className="mx-auto w-full max-w-[300px] rounded-[2rem] border-2 border-[rgba(137,233,0,0.3)] bg-night p-2.5 shadow-2xl shadow-black/60">
        {/* iPhone Notch */}
        <div className="mx-auto mb-2 flex h-4 w-24 items-center justify-center rounded-full bg-night-200 border border-[rgba(137,233,0,0.15)]">
          <span className="h-1.5 w-8 rounded-full bg-night-400" />
        </div>

        {/* Screen */}
        <div className="min-h-[260px] overflow-hidden rounded-[1.4rem] border border-[rgba(137,233,0,0.15)] bg-night-100">
          {screenshot.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={screenshot.imageUrl}
              alt={`${projectTitle} - ${screenshot.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <PlaceholderContent
              screenshot={screenshot}
              projectTitle={projectTitle}
            />
          )}
        </div>

        {/* Home indicator */}
        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-ash/60">
          <Smartphone size={11} className="text-kiwi" />
          <span style={{ fontFamily: "var(--font-jetbrains), monospace" }}>
            iOS / Android Device Frame
          </span>
        </div>
      </div>
    );
  }

  if (category === "Full-Stack Web") {
    return (
      <div className="w-full overflow-hidden rounded-xl border border-[rgba(137,233,0,0.25)] bg-night shadow-xl shadow-black/50">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(137,233,0,0.15)] bg-night-200 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-kiwi/80" />
          </div>
          <div
            className="flex flex-1 items-center gap-1.5 rounded-md bg-night-100 border border-[rgba(137,233,0,0.12)] px-3 py-1 text-[11px] text-ash truncate"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <Globe size={11} className="text-kiwi shrink-0" />
            <span className="truncate">{screenshot.title}</span>
          </div>
        </div>

        {/* Viewport */}
        <div className="min-h-[220px] bg-night-100">
          {screenshot.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={screenshot.imageUrl}
              alt={`${projectTitle} - ${screenshot.title}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <PlaceholderContent
              screenshot={screenshot}
              projectTitle={projectTitle}
            />
          )}
        </div>
      </div>
    );
  }

  // AI / ML Interface Frame
  return (
    <div className="w-full overflow-hidden rounded-xl border border-[rgba(137,233,0,0.28)] bg-night shadow-xl shadow-black/50">
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(137,233,0,0.15)] bg-night-200 px-4 py-2.5">
        <span
          className="inline-flex items-center gap-2 text-xs text-kiwi"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          <Brain size={14} />
          AI / ML Pipeline View
        </span>
        <span
          className="text-[10px] uppercase tracking-widest text-ash/70"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {screenshot.id}
        </span>
      </div>

      <div className="min-h-[220px] bg-night-100">
        {screenshot.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={screenshot.imageUrl}
            alt={`${projectTitle} - ${screenshot.title}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <PlaceholderContent
            screenshot={screenshot}
            projectTitle={projectTitle}
          />
        )}
      </div>
    </div>
  );
}
