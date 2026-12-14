import Link from "next/link";
import { ArrowRight, Briefcase, Code2, FolderKanban, Mail } from "lucide-react";
import AdminPageCard from "@/components/admin/AdminPageCard";
import MessageStats, {
  type MessageStatsData,
} from "@/components/admin/MessageStats";
import { requireAdminPage } from "@/lib/admin-guard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminPage();

  let messageStats: MessageStatsData = {
    total: 0,
    unread: 0,
    read: 0,
    latestDate: null,
  };
  let dbNotice: string | null = null;

  try {
    const [total, unread, latest] = await Promise.all([
      prisma.message.count(),
      prisma.message.count({ where: { isRead: false } }),
      prisma.message.findFirst({
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      }),
    ]);
    messageStats = {
      total,
      unread,
      read: total - unread,
      latestDate: latest?.createdAt?.toISOString() ?? null,
    };
  } catch {
    dbNotice =
      "PostgreSQL is not reachable with current .env credentials. Update DATABASE_URL and run `npx prisma migrate deploy` to load live message statistics.";
  }

  const overviewStats = [
    { label: "Sections", value: "6", icon: FolderKanban },
    { label: "Projects", value: "4", icon: Briefcase },
    { label: "Skills", value: "12", icon: Code2 },
    {
      label: "Messages",
      value: dbNotice ? "Offline" : String(messageStats.total),
      icon: Mail,
    },
  ];

  return (
    <AdminPageCard
      title="Dashboard"
      description="Overview of your portfolio metrics and PostgreSQL contact inbox."
    >
      <div className="space-y-8">
        {dbNotice && (
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-200">
            {dbNotice}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night p-4"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-kiwi/10 text-kiwi">
                  <Icon size={20} />
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-ash">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-white">
              Message Inbox Summary
            </h3>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-kiwi hover:underline"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Open Messages Manager
              <ArrowRight size={14} />
            </Link>
          </div>
          <MessageStats stats={messageStats} />
        </div>
      </div>
    </AdminPageCard>
  );
}
