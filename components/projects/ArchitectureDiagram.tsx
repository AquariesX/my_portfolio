"use client";

import { ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/data/projects";

type ArchitectureDiagramProps = {
  nodes: ArchitectureNode[];
};

/** Clean data-flow SVG + node diagram displaying each project's real stack layers. */
export default function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-xl border border-[rgba(137,233,0,0.18)] bg-night-100 p-4 sm:p-5 space-y-4">
      {/* Compact SVG Pipeline Flow */}
      <div className="overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${Math.max(nodes.length * 185, 540)} 68`}
          className="w-full min-w-[480px] h-16"
          role="img"
          aria-label="System architecture flow diagram"
        >
          {nodes.map((node, index) => {
            const x = index * 180 + 8;
            return (
              <g key={node.layer}>
                <rect
                  x={x}
                  y={8}
                  width={150}
                  height={50}
                  rx={10}
                  fill="#121812"
                  stroke="rgba(137, 233, 0, 0.38)"
                  strokeWidth={1.2}
                />
                <text
                  x={x + 12}
                  y={27}
                  fill="#89E900"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {node.layer.toUpperCase()}
                </text>
                <text
                  x={x + 12}
                  y={45}
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {node.label.length > 18
                    ? `${node.label.slice(0, 17)}…`
                    : node.label}
                </text>

                {index < nodes.length - 1 && (
                  <g>
                    <line
                      x1={x + 152}
                      y1={33}
                      x2={x + 176}
                      y2={33}
                      stroke="#89E900"
                      strokeWidth={1.5}
                      strokeDasharray="3 3"
                    />
                    <polygon
                      points={`${x + 174},29 ${x + 180},33 ${x + 174},37`}
                      fill="#89E900"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Detailed Layer Breakdown */}
      <div className="grid sm:grid-cols-2 gap-3">
        {nodes.map((node, idx) => (
          <div
            key={node.layer}
            className="rounded-lg border border-[rgba(137,233,0,0.12)] bg-night-200/80 p-3.5"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className="text-[10px] uppercase tracking-widest text-kiwi"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                0{idx + 1} · {node.layer}
              </span>
              <ArrowRight size={12} className="text-kiwi/50" />
            </div>
            <p className="text-sm font-semibold text-white">{node.label}</p>
            <p className="mt-1 text-xs text-ash leading-relaxed">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
