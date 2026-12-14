import AdminPageCard from "@/components/admin/AdminPageCard";
import type { AdminMessageItem } from "@/components/admin/MessageDetails";
import type { MessageStatsData } from "@/components/admin/MessageStats";
import MessageTable from "@/components/admin/MessageTable";
import { requireAdminPage } from "@/lib/admin-guard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  await requireAdminPage();

  let initialMessages: AdminMessageItem[] = [];
  let initialStats: MessageStatsData = {
    total: 0,
    unread: 0,
    read: 0,
    latestDate: null,
  };
  let dbError: string | null = null;

  try {
    const [rows, total, unread, latest] = await Promise.all([
      prisma.message.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      prisma.message.count(),
      prisma.message.count({ where: { isRead: false } }),
      prisma.message.findFirst({
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      }),
    ]);

    initialMessages = rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      subject: row.subject,
      message: row.message,
      isRead: row.isRead,
      createdAt: row.createdAt.toISOString(),
    }));

    initialStats = {
      total,
      unread,
      read: total - unread,
      latestDate: latest?.createdAt?.toISOString() ?? null,
    };
  } catch {
    dbError =
      "Unable to connect to PostgreSQL with current .env credentials. Configure DATABASE_URL and run `npx prisma migrate deploy` to manage messages.";
  }

  return (
    <AdminPageCard
      title="Messages"
      description="Inspect, filter, reply to, and manage contact form submissions stored in PostgreSQL."
    >
      <MessageTable
        initialMessages={initialMessages}
        initialStats={initialStats}
        dbError={dbError}
      />
    </AdminPageCard>
  );
}
