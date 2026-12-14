import { NextRequest, NextResponse } from "next/server";
import { sendContactNotificationEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { validateContactPayload } from "@/lib/validation";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB payload limit

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const byteLength = Number(contentLengthHeader);
      if (Number.isFinite(byteLength) && byteLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Request payload is too large." },
          { status: 400 }
        );
      }
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 400 }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(parsedBody);
    if (!validation.ok) {
      return NextResponse.json(
        {
          error: validation.error,
          fieldErrors: validation.fieldErrors,
        },
        { status: 400 }
      );
    }

    if (validation.isSpam) {
      // Silently succeed on honeypot trigger to avoid alerting automated bots
      return NextResponse.json(
        {
          ok: true,
          message:
            "Your message has been sent successfully. I'll get back to you soon!",
        },
        { status: 200 }
      );
    }

    const clientIp = extractClientIp(request);
    const rateLimit = await checkContactRateLimit(clientIp);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent from this connection. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const saved = await prisma.message.create({
      data: {
        name: validation.data.name,
        email: validation.data.email,
        subject: validation.data.subject,
        message: validation.data.message,
      },
    });

    const emailResult = await sendContactNotificationEmail({
      name: saved.name,
      email: saved.email,
      subject: saved.subject,
      message: saved.message,
      submittedAt: saved.createdAt,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your message has been sent successfully. I'll get back to you soon!",
        emailNotified: emailResult.sent,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[api/contact] Failed to handle contact submission:", err);
    return NextResponse.json(
      {
        error:
          "Unable to send your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
