"use client";

import type { ElementType } from "react";
import { CornerDownLeft } from "lucide-react";

export type CommandGroup = "Navigation" | "Projects" | "Quick Actions";

export type PaletteCommand = {
  id: string;
  label: string;
  subtitle: string;
  group: CommandGroup;
  keywords: string[];
  icon: ElementType;
  shortcut?: string;
  disabled?: boolean;
  onSelect: () => void;
};

type CommandItemProps = {
  command: PaletteCommand;
  isSelected: boolean;
  onHover: () => void;
  onSelect: () => void;
};

/** Single accessible option row inside the Command Palette listbox. */
export default function CommandItem({
  command,
  isSelected,
  onHover,
  onSelect,
}: CommandItemProps) {
  const Icon = command.icon;

  return (
    <button
      id={`cmd-option-${command.id}`}
      type="button"
      role="option"
      aria-selected={isSelected}
      aria-disabled={command.disabled}
      disabled={command.disabled}
      onMouseEnter={() => {
        if (!command.disabled) onHover();
      }}
      onClick={() => {
        if (!command.disabled) onSelect();
      }}
      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
        command.disabled
          ? "opacity-45 cursor-not-allowed"
          : isSelected
            ? "bg-kiwi/15 border border-[rgba(137,233,0,0.35)] text-white cursor-pointer"
            : "border border-transparent text-gray-200 hover:bg-night-200 cursor-pointer"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
            isSelected && !command.disabled
              ? "border-kiwi/45 bg-kiwi/15 text-kiwi"
              : "border-[rgba(137,233,0,0.15)] bg-night-100 text-ash"
          }`}
        >
          <Icon size={16} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{command.label}</p>
          <p className="text-xs text-ash truncate">{command.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {command.disabled ? (
          <span
            className="rounded-md border border-[rgba(137,233,0,0.15)] bg-night-100 px-2 py-0.5 text-[10px] uppercase tracking-wider text-ash"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            Unavailable
          </span>
        ) : isSelected ? (
          <span
            className="inline-flex items-center gap-1 text-[11px] text-kiwi"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <CornerDownLeft size={12} />
            Run
          </span>
        ) : command.shortcut ? (
          <span
            className="rounded-md border border-[rgba(137,233,0,0.15)] bg-night-100 px-2 py-0.5 text-[10px] text-ash"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {command.shortcut}
          </span>
        ) : null}
      </div>
    </button>
  );
}
