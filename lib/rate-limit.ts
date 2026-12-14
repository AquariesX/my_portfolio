import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

export type RateLimitCheck = {
  allowed: boolean;
  retryAfterSeconds: number;
};

function hashClientKey(ip: string, scope: string): string {
  const digest = createHash("sha256").update(`${scope}:${ip}`).digest("hex");
  return `${scope}:${digest}`;
}

/**
 * Persistent PostgreSQL-backed rate limiter so limits hold across serverless
 * invocations and multiple instances without in-memory drift.
 */
export async function checkContactRateLimit(
  clientIp: string
): Promise<RateLimitCheck> {
  const key = hashClientKey(clientIp || "unknown", "contact");
  const now = new Date();

  const existing = await prisma.contactRateLimit.findUnique({
    where: { key },
  });

  if (!existing) {
    await prisma.contactRateLimit.create({
      data: {
        key,
        count: 1,
        windowStart: now,
      },
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  const elapsedMs = now.getTime() - existing.windowStart.getTime();
  if (elapsedMs >= WINDOW_MS) {
    await prisma.contactRateLimit.update({
      where: { key },
      data: {
        count: 1,
        windowStart: now,
      },
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - elapsedMs) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  await prisma.contactRateLimit.update({
    where: { key },
    data: {
      count: { increment: 1 },
    },
  });

  return { allowed: true, retryAfterSeconds: 0 };
}
