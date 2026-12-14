"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { Terminal } from "lucide-react";

type TerminalEntry = {
  id: number;
  command?: string;
  lines: string[];
  tone?: "default" | "accent" | "error";
};

const QUICK_COMMANDS = ["help", "whoami", "stack", "socials", "clear"] as const;

const COMMAND_RESPONSES: Record<string, { lines: string[]; tone?: "default" | "accent" }> = {
  help: {
    tone: "accent",
    lines: [
      "Available commands:",
      "  help     - Show all supported commands",
      "  whoami   - Display developer profile & background",
      "  stack    - List core mobile, web, and backend technologies",
      "  socials  - Print GitHub, LinkedIn, and email links",
      "  clear    - Clear terminal output",
    ],
  },
  whoami: {
    lines: [
      "name     : Qasim Ali (Qasim)",
      "role     : Software Engineer & Flutter Developer",
      "degree   : BS Computer Science (2019 - 2023)",
      "company  : RapidTechPro (2023 - Present)",
      "location : Mandi Bahauddin, Punjab, Pakistan",
      "status   : Available for new opportunities",
    ],
  },
  stack: {
    lines: [
      "Mobile   : Flutter (95%), Dart (92%), Provider, Bloc, GetX",
      "Frontend : React.js (85%), Next.js (82%), TypeScript (80%), Tailwind CSS",
      "Backend  : Node.js (72%), Firebase (87%), REST APIs (90%), Supabase, JWT",
      "Database : MySQL (78%)",
      "Design   : UI/UX Design (80%), Figma, Clean Architecture",
      "Tools    : Git & GitHub (88%), Postman, VS Code, Android Studio",
    ],
  },
  socials: {
    tone: "accent",
    lines: [
      "GitHub   : https://github.com/qasimali09810",
      "LinkedIn : https://linkedin.com/in/qasim",
      "Email    : qasimali09810@gmail.com",
    ],
  },
};

const INITIAL_HISTORY: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    lines: COMMAND_RESPONSES.whoami.lines,
  },
  {
    id: 2,
    lines: ["Type 'help' or tap a command below to explore."],
    tone: "accent",
  },
];

/** Functional portfolio terminal with command history, keyboard navigation, and quick chips. */
export default function InteractiveTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>(["whoami"]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const nextIdRef = useRef(3);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    const match = COMMAND_RESPONSES[cmd];
    const nextId = nextIdRef.current++;

    if (match) {
      setEntries((prev) => [
        ...prev,
        {
          id: nextId,
          command: trimmed,
          lines: match.lines,
          tone: match.tone,
        },
      ]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: nextId,
        command: trimmed,
        lines: [
          `Command not found: '${trimmed}'. Type 'help' to see available commands.`,
        ],
        tone: "error",
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        historyIndex === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      className="flex h-full flex-col justify-between p-5 sm:p-6"
      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window bar */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(137,233,0,0.12)]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-kiwi/90" />
          <span className="ml-2 text-xs text-ash flex items-center gap-1.5">
            <Terminal size={12} className="text-kiwi" />
            interactive-shell
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-kiwi/70">
          bash
        </span>
      </div>

      {/* Output area */}
      <div
        ref={outputRef}
        className="my-3 h-52 sm:h-56 overflow-y-auto pr-1 space-y-3 text-xs leading-relaxed"
      >
        {entries.length === 0 && (
          <p className="text-ash/70">
            Terminal cleared. Type &apos;help&apos; for commands.
          </p>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command && (
              <div className="flex items-center gap-2 text-white">
                <span className="text-kiwi">visitor@portfolio:~$</span>
                <span>{entry.command}</span>
              </div>
            )}
            <div className="space-y-0.5 pl-2 border-l border-[rgba(137,233,0,0.2)]">
              {entry.lines.map((line, i) => (
                <p
                  key={i}
                  className={
                    entry.tone === "error"
                      ? "text-red-400"
                      : entry.tone === "accent"
                        ? "text-kiwi"
                        : "text-ash"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Prompt + Quick command chips */}
      <div className="space-y-2.5 pt-2 border-t border-[rgba(137,233,0,0.12)]">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 text-xs">
          <label htmlFor="portfolio-terminal-input" className="text-kiwi shrink-0">
            visitor@portfolio:~$
          </label>
          <input
            id="portfolio-terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help)"
            autoComplete="off"
            spellCheck={false}
            className="w-full min-w-0 bg-transparent text-white placeholder:text-ash/50 focus:outline-none"
          />
        </form>

        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
              }}
              className="rounded-md border border-[rgba(137,233,0,0.18)] bg-night-100 px-2 py-0.5 text-[11px] text-ash hover:border-kiwi/50 hover:text-kiwi transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
