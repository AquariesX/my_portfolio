import { Clock, Inbox, MailCheck, MailWarning } from "lucide-react";

export type MessageStatsData = {
  total: number;
  unread: number;
  read: number;
  latestDate: string | null;
};

/** Displays real-time PostgreSQL Message metrics for the admin dashboard and inbox. */
export default function MessageStats({ stats }: { stats: MessageStatsData }) {
  const formattedLatest = stats.latestDate
    ? new Date(stats.latestDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No messages yet";

  const cards = [
    {
      label: "Total Messages",
      value: String(stats.total),
      icon: Inbox,
    },
    {
      label: "Unread Messages",
      value: String(stats.unread),
      icon: MailWarning,
    },
    {
      label: "Read Messages",
      value: String(stats.read),
      icon: MailCheck,
    },
    {
      label: "Latest Message",
      value: formattedLatest,
      icon: Clock,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-[rgba(137,233,0,0.15)] bg-night p-4"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-kiwi/10 text-kiwi border border-[rgba(137,233,0,0.2)]">
              <Icon size={18} />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-white truncate">
              {card.value}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-ash">{card.label}</p>
          </div>
        );
      })}
    </div>
  );
}
