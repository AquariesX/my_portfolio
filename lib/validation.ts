export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field
};

export type SanitizedContactData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactValidationResult =
  | { ok: true; data: SanitizedContactData; isSpam: false }
  | { ok: true; isSpam: true }
  | { ok: false; error: string; fieldErrors: Partial<Record<keyof SanitizedContactData, string>> };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 160,
  messageMin: 10,
  messageMax: 3000,
} as const;

/** Strips dangerous control characters while preserving normal newlines in multi-line text. */
export function sanitizeInput(value: unknown, allowNewlines = false): string {
  if (typeof value !== "string") return "";
  const cleaned = allowNewlines
    ? value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    : value.replace(/[\x00-\x1F\x7F]/g, " ");
  return cleaned.trim();
}

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      error: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const record = raw as Record<string, unknown>;

  // Honeypot check: bots often fill hidden fields
  const honeypot = sanitizeInput(record.website);
  if (honeypot.length > 0) {
    return { ok: true, isSpam: true };
  }

  const name = sanitizeInput(record.name);
  const email = sanitizeInput(record.email).toLowerCase();
  const subject = sanitizeInput(record.subject);
  const message = sanitizeInput(record.message, true);

  const fieldErrors: Partial<Record<keyof SanitizedContactData, string>> = {};

  if (name.length < CONTACT_LIMITS.nameMin) {
    fieldErrors.name = `Full name must be at least ${CONTACT_LIMITS.nameMin} characters.`;
  } else if (name.length > CONTACT_LIMITS.nameMax) {
    fieldErrors.name = `Full name must be under ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (!email || email.length > CONTACT_LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (subject.length < CONTACT_LIMITS.subjectMin) {
    fieldErrors.subject = `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`;
  } else if (subject.length > CONTACT_LIMITS.subjectMax) {
    fieldErrors.subject = `Subject must be under ${CONTACT_LIMITS.subjectMax} characters.`;
  }

  if (message.length < CONTACT_LIMITS.messageMin) {
    fieldErrors.message = `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    fieldErrors.message = `Message must be under ${CONTACT_LIMITS.messageMax} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0] ?? "Invalid form data.";
    return { ok: false, error: firstError, fieldErrors };
  }

  return {
    ok: true,
    isSpam: false,
    data: { name, email, subject, message },
  };
}
