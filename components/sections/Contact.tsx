"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Briefcase, Code2, MapPin } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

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

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="py-24 bg-night-100 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading label="// get_in_touch" title="Contact Me" />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="space-y-6"
          >
            <p className="text-ash text-base leading-relaxed">
              I&apos;m always open to discussing new opportunities, interesting
              projects, or just a friendly chat about tech. Send a message
              directly here - I typically respond within 24 hours.
            </p>

            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.4 }}
                >
                  <SpotlightCard className="rounded-xl">
                    <div className="flex items-center gap-4 p-4">
                      <div className="p-2.5 rounded-lg bg-kiwi/10 border border-[rgba(137,233,0,0.2)] shrink-0 group-hover:bg-kiwi/20 transition-colors">
                        <Icon size={16} className="text-kiwi" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-ash/70 mb-0.5">{label}</div>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-sm text-white hover:text-kiwi transition-colors truncate block"
                            style={{
                              fontFamily:
                                href.includes("@") ||
                                href.includes("github") ||
                                href.includes("linkedin")
                                  ? "var(--font-jetbrains), monospace"
                                  : undefined,
                            }}
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="text-sm text-ash">{value}</span>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-kiwi/10 border border-[rgba(137,233,0,0.25)]"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-kiwi animate-pulse shrink-0" />
              <span className="text-kiwi text-sm font-medium">
                Available for new opportunities
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
