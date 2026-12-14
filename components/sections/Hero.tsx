"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Briefcase, Code2, Mail } from "lucide-react";
import CyberGrid from "@/components/ui/CyberGrid";
import MagneticButton from "@/components/ui/MagneticButton";

const roles = [
  "Software Engineer",
  "Flutter Developer",
  "Full-Stack Web Developer",
  "UI/UX Designer",
];

const floatingSnippets = [
  { code: "flutter build apk --release", delay: 0, x: "66%", y: "18%" },
  { code: "const [state, setState] = useState()", delay: 1.2, x: "70%", y: "42%" },
  { code: "git push origin main", delay: 2.4, x: "78%", y: "66%" },
  { code: "await FirebaseAuth.signIn()", delay: 1.8, x: "58%", y: "78%" },
];

const greetingChars = Array.from("I'm ");
const nameChars = Array.from("Qasim");

function TypedText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const current = roles[roleIndex];
    const isWordComplete = !isDeleting && charIndex === current.length;
    const isWordCleared = isDeleting && charIndex === 0;

    if (isWordComplete) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pauseTimer);
    }

    if (isWordCleared) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((r) => (r + 1) % roles.length);
      }, 220);
      return () => clearTimeout(nextTimer);
    }

    const speed = isDeleting ? 38 : 75;
    const tickTimer = setTimeout(() => {
      const nextIndex = isDeleting ? charIndex - 1 : charIndex + 1;
      setDisplayText(current.slice(0, nextIndex));
      setCharIndex(nextIndex);
    }, speed);

    return () => clearTimeout(tickTimer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <span className="text-kiwi kiwi-text-glow">
      {displayText}
      <span className="animate-blink-cursor text-kiwi">|</span>
    </span>
  );
}

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-night"
    >
      <CyberGrid />

      {/* Subtle floating code snippets on large viewports */}
      {floatingSnippets.map((snippet, i) => (
        <motion.div
          key={snippet.code}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ delay: snippet.delay + 0.9, duration: 0.7 }}
          className="absolute hidden lg:block pointer-events-none z-10"
          style={{ left: snippet.x, top: snippet.y }}
        >
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: [0, i % 2 === 0 ? 0.8 : -0.8, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: snippet.delay,
            }}
            className="px-3.5 py-2 rounded-lg bg-night-200/75 border border-[rgba(137,233,0,0.15)] backdrop-blur-md shadow-lg shadow-black/40"
          >
            <code
              className="text-xs text-ash"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              <span className="text-kiwi/70 mr-1.5">$</span>
              {snippet.code}
            </code>
          </motion.div>
        </motion.div>
      ))}

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-24 pt-28">
        <div className="max-w-3xl">
          {/* Status + Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-[rgba(137,233,0,0.2)] bg-night-200/80 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-kiwi animate-pulse" />
            <span
              className="text-kiwi text-xs font-medium tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {"// Hello, World!"}
            </span>
          </motion.div>

          {/* Kinetic Character-by-Character Name Heading */}
          <h1
            aria-label="I'm Qasim"
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-bold text-white leading-[1.08] tracking-tight mb-5"
          >
            <span aria-hidden="true" className="inline-flex flex-wrap items-baseline">
              {greetingChars.map((char, idx) => (
                <motion.span
                  key={`g-${idx}`}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.18 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "mr-3 sm:mr-4" : ""}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}

              <span className="relative inline-flex text-kiwi animate-glitch">
                {nameChars.map((char, idx) => (
                  <motion.span
                    key={`n-${idx}`}
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.5,
                      delay: 0.36 + idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}

                <motion.span
                  className="absolute -bottom-1.5 left-0 h-[3px] bg-gradient-to-r from-kiwi via-kiwi-light to-kiwi/20 rounded-full kiwi-glow"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.85, duration: 0.6, ease: "easeOut" }}
                />
              </span>
            </span>
          </h1>

          {/* Typed Role */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.52 }}
            className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 min-h-[2.5rem] flex items-center"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <span className="text-ash mr-2.5 text-lg sm:text-xl">&gt;</span>
            <TypedText />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="text-ash text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
          >
            CS graduate with{" "}
            <span className="text-white font-medium">2+ years</span> of industry
            experience building elegant mobile apps with{" "}
            <span className="text-kiwi font-medium">Flutter</span>, scalable web
            platforms with{" "}
            <span className="text-kiwi font-medium">Next.js</span>, and
            intuitive user experiences.
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.78 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <MagneticButton
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-kiwi text-night font-bold rounded-xl transition-all duration-200 hover:bg-kiwi-light kiwi-glow text-sm cursor-pointer"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              View Projects
              <ArrowRight size={16} />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[rgba(137,233,0,0.35)] bg-night-200/70 backdrop-blur-sm text-kiwi font-medium rounded-xl transition-all duration-200 hover:bg-kiwi/10 hover:border-kiwi text-sm cursor-pointer"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <span
              className="text-ash/70 text-xs"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {"// find me on"}
            </span>
            <div className="flex items-center gap-2.5">
              {[
                {
                  icon: Code2,
                  href: "https://github.com/qasimali09810",
                  label: "GitHub",
                },
                {
                  icon: Briefcase,
                  href: "https://linkedin.com/in/qasim",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:qasimali09810@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-2.5 rounded-xl bg-night-200/80 border border-[rgba(137,233,0,0.15)] text-ash hover:text-kiwi hover:border-kiwi/50 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.5 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-ash/70 hover:text-kiwi transition-colors"
        aria-label="Scroll down to About section"
      >
        <span
          className="text-[11px] tracking-[0.25em] uppercase"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
