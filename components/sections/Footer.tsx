"use client";

import { ArrowUp, Briefcase, Code2, Heart, Mail, Terminal } from "lucide-react";

const socialLinks = [
  { icon: Code2, href: "https://github.com/qasimali09810", label: "GitHub" },
  { icon: Briefcase, href: "https://linkedin.com/in/qasim", label: "LinkedIn" },
  { icon: Mail, href: "mailto:qasimali09810@gmail.com", label: "Email" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (href: string) => {
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-night border-t border-[rgba(137,233,0,0.15)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={18} className="text-kiwi" />
              <span
                className="text-kiwi font-bold text-lg kiwi-text-glow"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                &lt;Qasim /&gt;
              </span>
            </div>
            <p className="text-ash text-sm leading-relaxed max-w-xs">
              Software Engineer crafting elegant mobile apps and scalable web
              solutions with a passion for clean code and great UX.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4
              className="text-kiwi text-xs font-medium tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-ash hover:text-kiwi transition-colors text-sm cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4
              className="text-kiwi text-xs font-medium tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Connect
            </h4>
            <div className="space-y-2 mb-5">
              <a
                href="mailto:qasimali09810@gmail.com"
                className="block text-ash hover:text-kiwi transition-colors text-sm"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                qasimali09810@gmail.com
              </a>
              <p className="text-ash/70 text-xs">
                Mandi Bahauddin, Punjab, Pakistan
              </p>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-2.5 rounded-lg bg-night-200 border border-[rgba(137,233,0,0.15)] text-ash hover:text-kiwi hover:border-kiwi/45 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[rgba(137,233,0,0.12)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-ash/70 text-xs flex items-center gap-1.5"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            Copyright {new Date().getFullYear()} Qasim. Built with{" "}
            <Heart size={11} className="text-kiwi fill-kiwi" /> using Next.js &amp;
            Framer Motion
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-ash hover:text-kiwi transition-all duration-200 group cursor-pointer"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            Back to top
            <span className="p-1.5 rounded bg-night-200 border border-[rgba(137,233,0,0.15)] group-hover:border-kiwi/45 transition-colors">
              <ArrowUp size={12} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
