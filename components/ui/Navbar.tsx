"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, X, Terminal } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openCommandPalette = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-night/90 backdrop-blur-md border-b border-[rgba(137,233,0,0.15)] shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <Terminal
              size={18}
              className="text-kiwi group-hover:animate-pulse-glow"
            />
            <span
              className="text-lg font-bold text-kiwi kiwi-text-glow"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              &lt;Qasim /&gt;
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg cursor-pointer ${
                    isActive ? "text-kiwi" : "text-ash hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-kiwi/10 border border-[rgba(137,233,0,0.3)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette (Ctrl+K or Cmd+K)"
              className="ml-2 inline-flex items-center gap-2 rounded-lg border border-[rgba(137,233,0,0.2)] bg-night-200/80 px-2.5 py-1.5 text-xs text-ash hover:border-kiwi/50 hover:text-kiwi transition-colors cursor-pointer"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              <Search size={13} />
              <span>⌘K</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-1.5">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              className="p-2 rounded-lg border border-[rgba(137,233,0,0.18)] text-ash hover:text-kiwi transition-colors cursor-pointer"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="p-2 text-ash hover:text-kiwi transition-colors cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-night-100/95 backdrop-blur-md border-b border-[rgba(137,233,0,0.15)] overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  type="button"
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeSection === link.href.slice(1)
                      ? "text-kiwi bg-kiwi/10 border border-[rgba(137,233,0,0.25)]"
                      : "text-ash hover:text-white hover:bg-night-200"
                  }`}
                  style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                >
                  <span className="text-kiwi/70 mr-2">&gt;</span>
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
