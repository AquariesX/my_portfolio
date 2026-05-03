"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  Briefcase,
  Code2,
  Send,
  MapPin,
  CheckCircle,
  Loader2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "qasimali09810@gmail.com",
    href: "mailto:qasimali09810@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "Available on request",
    href: null,
  },
  {
    icon: Code2,
    label: "GitHub",
    value: "github.com/qasimali09810",
    href: "https://github.com/qasimali09810",
  },
  {
    icon: Briefcase,
    label: "LinkedIn",
    value: "linkedin.com/in/qasim",
    href: "https://linkedin.com/in/qasim",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mandi Bahauddin, Punjab, Pakistan",
    href: null,
  },
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    await new Promise((r) => setTimeout(r, 500));
    window.location.href = `mailto:qasimali09810@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-night-200 border border-night-300 text-gray-200 placeholder-gray-600 text-sm focus:outline-none focus:border-kiwi/50 focus:ring-1 focus:ring-kiwi/30 focus:bg-night-200 transition-all duration-200";

  return (
    <section id="contact" className="py-24 bg-night-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="text-kiwi text-xs font-medium tracking-widest uppercase"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {"// get_in_touch"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mt-2 mb-4">
            Contact Me
          </h2>
          <div className="h-px w-16 bg-kiwi rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-gray-400 text-base leading-relaxed">
              I&apos;m always open to discussing new opportunities, interesting
              projects, or just a friendly chat about tech. Feel free to reach
              out - I typically respond within 24 hours.
            </p>

            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-night-200 border border-night-300 card-glow group transition-all duration-300"
                >
                  <div className="p-2.5 rounded-lg bg-kiwi/10 border border-kiwi/20 flex-shrink-0 group-hover:bg-kiwi/20 transition-colors">
                    <Icon size={16} className="text-kiwi" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-600 mb-0.5">{label}</div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-gray-300 hover:text-kiwi transition-colors truncate block"
                        style={{ fontFamily: href.includes("@") || href.includes("github") || href.includes("linkedin") ? "var(--font-jetbrains), monospace" : undefined }}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm text-gray-400">{value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-kiwi/10 border border-kiwi/20"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-kiwi animate-pulse flex-shrink-0" />
              <span className="text-kiwi text-sm font-medium">
                Available for new opportunities
              </span>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-night-200 border border-night-300 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration / Job opportunity"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className={`w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  status === "sent"
                    ? "bg-kiwi/20 border border-kiwi/30 text-kiwi cursor-default"
                    : "bg-kiwi text-night hover:bg-kiwi-light hover:scale-[1.02] kiwi-glow disabled:opacity-70 disabled:cursor-not-allowed"
                }`}
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {status === "idle" && (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
                {status === "sending" && (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Preparing Email...
                  </>
                )}
                {status === "sent" && (
                  <>
                    <CheckCircle size={16} />
                    Email Draft Opened
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
