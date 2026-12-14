import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "portfolio_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export type AdminSession = {
  email: string;
  exp: number;
};

function getAuthConfig() {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  return { email, password, secret };
}

export function isAdminAuthConfigured(): boolean {
  const { email, password, secret } = getAuthConfig();
  return Boolean(email && password && secret && secret.length >= 16);
}

function safeDigestEqual(a: string, b: string): boolean {
  const digestA = createHmac("sha256", "compare").update(a).digest();
  const digestB = createHmac("sha256", "compare").update(b).digest();
  return timingSafeEqual(digestA, digestB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const cfg = getAuthConfig();
  if (!cfg.email || !cfg.password || !cfg.secret) {
    return false;
  }
  const emailMatch = safeDigestEqual(
    email.trim().toLowerCase(),
    cfg.email.toLowerCase()
  );
  const passwordMatch = safeDigestEqual(password, cfg.password);
  return emailMatch && passwordMatch;
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createAdminSessionToken(email: string): string {
  const { secret } = getAuthConfig();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }
  const payload: AdminSession = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(token: string): AdminSession | null {
  const { secret } = getAuthConfig();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSignature = signPayload(encodedPayload, secret);
  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as AdminSession;
    if (!parsed.email || typeof parsed.exp !== "number") return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isAdminAuthConfigured()) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminSessionToken(token);
}
