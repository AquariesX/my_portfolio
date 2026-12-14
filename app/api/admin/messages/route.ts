import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status") ?? "all";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
    const limit = Math.min(
      50,
      Math.max(1, Number(searchParams.get("limit") ?? "20") || 20)
    );

    const where =
      statusFilter === "unread"
        ? { isRead: false }
        : statusFilter === "read"
          ? { isRead: true }
          : {};

    const [messages, filteredTotal, total, unread, latest] = await Promise.all([
      prisma.message.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.message.count({ where }),
      prisma.message.count(),
      prisma.message.count({ where: { isRead: false } }),
      prisma.message.findFirst({
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      }),
    ]);

    return NextResponse.json(
      {
        messages,
        stats: {
          total,
          unread,
          read: total - unread,
          latestDate: latest?.createdAt?.toISOString() ?? null,
        },
        pagination: {
          page,
          limit,
          total: filteredTotal,
          totalPages: Math.max(1, Math.ceil(filteredTotal / limit)),
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[api/admin/messages] Failed to load messages:", err);
    return NextResponse.json(
      { error: "Failed to load messages from database." },
      { status: 500 }
    );
  }
}
