"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Check,
  Code2,
  Compass,
  Copy,
  FileDown,
  FolderKanban,
  Home,
  LayoutDashboard,
  Mail,
  Search,
  Shield,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { useProjectDrawer } from "@/components/projects/ProjectDrawerContext";
import CommandItem, {
  type CommandGroup,
  type PaletteCommand,
} from "@/components/command-palette/CommandItem";

const GROUP_ORDER: CommandGroup[] = ["Navigation", "Projects", "Quick Actions"];

function isTypingInField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

/**
 * Global developer command palette triggered via Ctrl+K / Cmd+K or Navbar button.
 * Supports real-time filtering, keyboard arrow navigation, ARIA combobox/listbox semantics,
 * and focus restoration on close.
 */
export default function CommandPalette() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const { openProjectById } = useProjectDrawer();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedBanner, setCopiedBanner] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      closePalette();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    },
    [closePalette]
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("qasimali09810@gmail.com");
      setCopiedBanner(true);
      setTimeout(() => setCopiedBanner(false), 2400);
    } catch {
      // Fallback ignored silently if clipboard permission unavailable
    }
    closePalette();
  }, [closePalette]);

  const commands: PaletteCommand[] = useMemo(() => {
    const navCommands: PaletteCommand[] = [
      {
        id: "nav-home",
        label: "Go to Home",
        subtitle: "Jump to the hero landing section",
        group: "Navigation",
        keywords: ["home", "hero", "top", "start"],
        icon: Home,
        onSelect: () => scrollToSection("home"),
      },
      {
        id: "nav-about",
        label: "Go to About",
        subtitle: "Open the Bento Grid, live clock & terminal",
        group: "Navigation",
        keywords: ["about", "bio", "terminal", "clock", "bento"],
        icon: User,
        onSelect: () => scrollToSection("about"),
      },
      {
        id: "nav-skills",
        label: "Go to Skills",
        subtitle: "Browse Flutter, Next.js & backend stack",
        group: "Navigation",
        keywords: ["skills", "tech", "stack", "flutter", "nextjs"],
        icon: Wrench,
        onSelect: () => scrollToSection("skills"),
      },
      {
        id: "nav-experience",
        label: "Go to Experience",
        subtitle: "View RapidTechPro timeline & education",
        group: "Navigation",
        keywords: ["experience", "work", "rapidtechpro", "career"],
        icon: Briefcase,
        onSelect: () => scrollToSection("experience"),
      },
      {
        id: "nav-projects",
        label: "Go to Projects",
        subtitle: "Explore featured case studies",
        group: "Navigation",
        keywords: ["projects", "portfolio", "work", "case study"],
        icon: FolderKanban,
        onSelect: () => scrollToSection("projects"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        subtitle: "Send a direct message via contact pipeline",
        group: "Navigation",
        keywords: ["contact", "email", "message", "hire"],
        icon: Mail,
        onSelect: () => scrollToSection("contact"),
      },
    ];

    const projectCommands: PaletteCommand[] = projectsData.map((project) => ({
      id: `project-${project.id}`,
      label: `View ${project.shortTitle}`,
      subtitle: `${project.category} — Open full case study`,
      group: "Projects",
      keywords: [
        "project",
        "projects",
        "case study",
        project.shortTitle.toLowerCase(),
        project.title.toLowerCase(),
        project.category.toLowerCase(),
        ...project.technologies.map((t) => t.toLowerCase()),
      ],
      icon: Sparkles,
      onSelect: () => {
        closePalette();
        setTimeout(() => {
          openProjectById(project.id);
        }, 80);
      },
    }));

    const quickCommands: PaletteCommand[] = [
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        subtitle: "qasimali09810@gmail.com",
        group: "Quick Actions",
        keywords: ["copy", "email", "contact", "mail", "qasim"],
        icon: Copy,
        onSelect: () => void copyEmail(),
      },
      {
        id: "action-resume",
        label: "Download Resume",
        subtitle: "No resume file uploaded in public/ yet",
        group: "Quick Actions",
        keywords: ["resume", "cv", "download", "pdf"],
        icon: FileDown,
        disabled: true,
        onSelect: () => {},
      },
      {
        id: "action-github",
        label: "Open GitHub",
        subtitle: "github.com/qasimali09810",
        group: "Quick Actions",
        keywords: ["github", "code", "repos", "git"],
        icon: Code2,
        onSelect: () => {
          closePalette();
          window.open("https://github.com/qasimali09810", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn",
        subtitle: "linkedin.com/in/qasim",
        group: "Quick Actions",
        keywords: ["linkedin", "social", "profile"],
        icon: Compass,
        onSelect: () => {
          closePalette();
          window.open("https://linkedin.com/in/qasim", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-admin",
        label: "Open Admin Dashboard",
        subtitle: "Navigate to /admin (authentication required)",
        group: "Quick Actions",
        keywords: ["admin", "dashboard", "cms", "messages", "login"],
        icon: LayoutDashboard,
        shortcut: "/admin",
        onSelect: () => {
          closePalette();
          router.push("/admin");
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...quickCommands];
  }, [closePalette, copyEmail, openProjectById, router, scrollToSection]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.keywords.some((kw) => kw.includes(q))
    );
  }, [commands, query]);

  const enabledCommands = useMemo(
    () => filteredCommands.filter((c) => !c.disabled),
    [filteredCommands]
  );

  // Global keyboard shortcut listener (Ctrl+K / Cmd+K) + custom trigger event
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === "k";
      const hasModifier = e.ctrlKey || e.metaKey;

      if (isK && hasModifier) {
        if (!isOpen && isTypingInField(e.target)) {
          return;
        }
        e.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closePalette();
      }
    };

    const handleCustomOpen = () => {
      openPalette();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [closePalette, isOpen, openPalette]);

  // Auto-focus search input on open and restore previous focus on close
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      restoreFocusRef.current = document.activeElement as HTMLElement | null;
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(t);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const target = restoreFocusRef.current;
      const t = setTimeout(() => {
        target?.focus?.();
      }, 0);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (enabledCommands.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % enabledCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + enabledCommands.length) % enabledCommands.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = enabledCommands[selectedIndex];
      target?.onSelect();
    }
  };

  const activeEnabledId = enabledCommands[selectedIndex]?.id;

  return (
    <>
      {/* Copied email toast */}
      <AnimatePresence>
        {copiedBanner && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-[rgba(137,233,0,0.4)] bg-night-200 px-4 py-2.5 text-xs font-medium text-kiwi shadow-xl shadow-black/50"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <Check size={14} />
            Copied qasimali09810@gmail.com
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
            role="dialog"
            aria-modal="true"
            aria-label="Developer command palette"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              onClick={closePalette}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Palette Panel */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: -10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: -10 }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[rgba(137,233,0,0.3)] bg-night-100/95 shadow-2xl shadow-black/80 backdrop-blur-xl"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b border-[rgba(137,233,0,0.15)] px-4 py-3.5">
                <Search size={18} className="text-kiwi shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-palette-listbox"
                  aria-activedescendant={
                    activeEnabledId ? `cmd-option-${activeEnabledId}` : undefined
                  }
                  aria-label="Search commands"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command or search (e.g. pro, contact, admin)..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-ash/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closePalette}
                  aria-label="Close command palette"
                  className="rounded-lg border border-[rgba(137,233,0,0.15)] p-1 text-ash hover:text-kiwi cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Command List */}
              <div
                id="command-palette-listbox"
                role="listbox"
                aria-label="Available commands"
                className="max-h-[55vh] overflow-y-auto p-2.5 space-y-3"
              >
                {filteredCommands.length === 0 ? (
                  <div className="py-10 text-center text-sm text-ash">
                    No matching commands found for &ldquo;{query}&rdquo;.
                  </div>
                ) : (
                  GROUP_ORDER.map((group) => {
                    const groupItems = filteredCommands.filter(
                      (c) => c.group === group
                    );
                    if (groupItems.length === 0) return null;

                    return (
                      <div key={group} className="space-y-1">
                        <p
                          className="px-3 pt-1 text-[10px] uppercase tracking-[0.2em] text-kiwi/80"
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          {group}
                        </p>
                        {groupItems.map((cmd) => {
                          const enabledIdx = enabledCommands.findIndex(
                            (e) => e.id === cmd.id
                          );
                          const isSelected =
                            !cmd.disabled && enabledIdx === selectedIndex;

                          return (
                            <CommandItem
                              key={cmd.id}
                              command={cmd}
                              isSelected={isSelected}
                              onHover={() => {
                                if (enabledIdx >= 0) {
                                  setSelectedIndex(enabledIdx);
                                }
                              }}
                              onSelect={cmd.onSelect}
                            />
                          );
                        })}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Shortcut Hints */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(137,233,0,0.12)] bg-night/80 px-4 py-2.5 text-[11px] text-ash/80"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Execute</span>
                  <span>ESC Close</span>
                </div>
                <span className="inline-flex items-center gap-1 text-kiwi/80">
                  <Shield size={11} />
                  Ctrl+K / Cmd+K
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
