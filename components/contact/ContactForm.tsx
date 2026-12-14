"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AlertCircle, CheckCircle, Loader2, Send } from "lucide-react";
import { CONTACT_LIMITS, validateContactPayload } from "@/lib/validation";
import MagneticButton from "@/components/ui/MagneticButton";
import SpotlightCard from "@/components/ui/SpotlightCard";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
};

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

/** Production contact form backed by /api/contact with client validation, honeypot, and feedback banners. */
export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error" || status === "sent") {
      setStatus("idle");
      setFeedbackMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const validation = validateContactPayload(form);
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setStatus("error");
      setFeedbackMessage(validation.error);
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedbackMessage(
          data.error || "Failed to send message. Please check your inputs."
        );
        return;
      }

      setStatus("sent");
      setFeedbackMessage(
        data.message ||
          "Your message has been sent successfully. I'll get back to you soon!"
      );
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while sending message. Please try again."
      );
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-night-100 border border-[rgba(137,233,0,0.15)] text-white placeholder-ash/50 text-sm focus:outline-none focus:border-kiwi/60 focus:ring-1 focus:ring-kiwi/30 transition-all duration-200";

  return (
    <SpotlightCard>
      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
        {/* Honeypot field hidden from human users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs text-ash mb-1.5"
            >
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              minLength={CONTACT_LIMITS.nameMin}
              maxLength={CONTACT_LIMITS.nameMax}
              aria-invalid={Boolean(fieldErrors.name)}
              className={inputClass}
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs text-ash mb-1.5"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
              maxLength={CONTACT_LIMITS.emailMax}
              aria-invalid={Boolean(fieldErrors.email)}
              className={inputClass}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs text-ash mb-1.5"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Project collaboration / Job opportunity"
            required
            minLength={CONTACT_LIMITS.subjectMin}
            maxLength={CONTACT_LIMITS.subjectMax}
            aria-invalid={Boolean(fieldErrors.subject)}
            className={inputClass}
          />
          {fieldErrors.subject && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.subject}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="contact-message" className="block text-xs text-ash">
              Message
            </label>
            <span
              className="text-[11px] text-ash/60 tabular-nums"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {form.message.length}/{CONTACT_LIMITS.messageMax}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me about your project or opportunity..."
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.messageMax}
            rows={5}
            aria-invalid={Boolean(fieldErrors.message)}
            className={`${inputClass} resize-none`}
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>
          )}
        </div>

        {status === "sent" && feedbackMessage && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-kiwi/35 bg-kiwi/10 p-3.5 text-xs sm:text-sm text-kiwi"
          >
            <CheckCircle size={16} className="shrink-0 mt-0.5" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {status === "error" && feedbackMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-300"
          >
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        <div className="pt-1">
          <MagneticButton
            type="submit"
            fullWidth
            disabled={status === "sending"}
            className={`w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
              status === "sent"
                ? "bg-kiwi/20 border border-kiwi/35 text-kiwi hover:bg-kiwi/25"
                : "bg-kiwi text-night hover:bg-kiwi-light kiwi-glow disabled:opacity-70 disabled:cursor-not-allowed"
            }`}
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </MagneticButton>
        </div>
      </form>
    </SpotlightCard>
  );
}
