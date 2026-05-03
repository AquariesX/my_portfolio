"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Briefcase, Code2, Mail } from "lucide-react";

const roles = [
  "Software Engineer",
  "Flutter Developer",
  "Full-Stack Web Developer",
  "UI/UX Designer",
];

const floatingSnippets = [
  { code: "flutter build apk --release", delay: 0, x: "8%", y: "20%" },
  { code: "const [state, setState] = useState()", delay: 1.5, x: "75%", y: "15%" },
  { code: "git push origin main", delay: 3, x: "85%", y: "60%" },
  { code: "npm run dev", delay: 0.8, x: "5%", y: "70%" },
  { code: "await FirebaseAuth.signIn()", delay: 2.2, x: "70%", y: "80%" },
  { code: "SELECT * FROM users", delay: 1, x: "15%", y: "85%" },
];

function TypedText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800);
          return;
        }
        setCharIndex((c) => c + 1);
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
          setCharIndex(0);
          return;
        }
        setCharIndex((c) => c - 1);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <span className="text-kiwi kiwi-text-glow">
      {displayText}
      <span className="animate-blink-cursor text-kiwi">|</span>
    </span>
  );
}

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-night"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(137,233,0,0.04)_0%,transparent_70%)]" />

      {/* Floating code snippets */}
      {floatingSnippets.map((snippet, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: snippet.delay + 1.2, duration: 0.8 }}
          className="absolute hidden lg:block pointer-events-none"
          style={{ left: snippet.x, top: snippet.y }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, i % 2 === 0 ? 1 : -1, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: snippet.delay,
            }}
            className="px-3 py-1.5 rounded bg-night-200/80 border border-night-300 backdrop-blur-sm"
          >
            <code
              className="text-xs text-gray-500"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {snippet.code}
            </code>
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 pt-28">
        <div className="max-w-3xl">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4"
          >
            <span
              className="text-kiwi text-sm font-medium tracking-widest uppercase"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {"// Hello, World!"}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-100 leading-tight mb-4"
          >
            I&apos;m{" "}
            <span className="text-kiwi kiwi-text-glow relative">
              Qasim
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] bg-kiwi rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
              />
            </span>
          </motion.h1>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 h-10"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            <TypedText />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
          >
            CS graduate with{" "}
            <span className="text-gray-200 font-medium">2+ years</span> of
            industry experience building elegant mobile apps with{" "}
            <span className="text-kiwi font-medium">Flutter</span>, scalable
            web platforms with{" "}
            <span className="text-kiwi font-medium">Next.js</span>, and
            intuitive user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 px-6 py-3 bg-kiwi text-night font-bold rounded-lg transition-all duration-200 hover:bg-kiwi-light hover:scale-105 kiwi-glow text-sm"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              View Projects
              <ArrowRight size={16} />
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-3 border border-kiwi/50 text-kiwi font-medium rounded-lg transition-all duration-200 hover:bg-kiwi/10 hover:border-kiwi hover:scale-105 text-sm"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex items-center gap-5"
          >
            <span
              className="text-gray-600 text-xs"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {"// find me on"}
            </span>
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
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-500 hover:text-kiwi transition-all duration-200 hover:scale-110 rounded-lg hover:bg-kiwi/10"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 hover:text-kiwi transition-colors group"
        aria-label="Scroll down"
      >
        <span
          className="text-xs tracking-widest"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
