"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Mail,
  MailOpen,
  RefreshCw,
  Reply,
  Trash2,
} from "lucide-react";
import MessageDetails, {
  type AdminMessageItem,
} from "@/components/admin/MessageDetails";
import MessageStats, {
  type MessageStatsData,
} from "@/components/admin/MessageStats";

type MessageTableProps = {
  initialMessages: AdminMessageItem[];
  initialStats: MessageStatsData;
  dbError?: string | null;
};

type FilterStatus = "all" | "unread" | "read";

/** Interactive admin inbox table with filtering, pagination, read/unread toggle, reply, and deletion. */
export default function MessageTable({
  initialMessages,
  initialStats,
  dbError: initialDbError = null,
}: MessageTableProps) {
  const [messages, setMessages] = useState<AdminMessageItem[]>(initialMessages);
  const [stats, setStats] = useState<MessageStatsData>(initialStats);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminMessageItem | null>(null);
  const [error, setError] = useState<string | null>(initialDbError);

  const fetchMessages = async (
    nextFilter: FilterStatus = filter,
    nextPage: number = page
  ) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/messages?status=${nextFilter}&page=${nextPage}&limit=20`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to load messages.");
      }
      const data = (await res.json()) as {
        messages: AdminMessageItem[];
        stats: MessageStatsData;
        pagination: { page: number; totalPages: number };
      };
      setMessages(data.messages);
      setStats(data.stats);
      setPage(data.pagination.page);
      setTotalPages(data.pagination.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (nextFilter: FilterStatus) => {
    setFilter(nextFilter);
    setPage(1);
    void fetchMessages(nextFilter, 1);
  };

  const handleToggleRead = async (msg: AdminMessageItem) => {
    setBusyId(msg.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !msg.isRead }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to update message status.");
      }
      if (selected?.id === msg.id) {
        setSelected({ ...msg, isRead: !msg.isRead });
      }
      await fetchMessages(filter, page);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update message status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleView = async (msg: AdminMessageItem) => {
    setSelected(msg);
    if (!msg.isRead) {
      await handleToggleRead(msg);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to delete message.");
      }
      if (selected?.id === id) {
        setSelected(null);
      }
      await fetchMessages(filter, page);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete message.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <MessageStats stats={stats} />

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200"
        >
          {error}
        </div>
      )}

      {/* Filter & Refresh Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", "unread", "read"] as FilterStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => handleFilterChange(status)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium capitalize transition-colors cursor-pointer ${
                filter === status
                  ? "bg-kiwi text-night font-semibold"
                  : "border border-[rgba(137,233,0,0.15)] bg-night text-ash hover:text-white"
              }`}
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              {status}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => void fetchMessages(filter, page)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-[rgba(137,233,0,0.2)] bg-night px-3.5 py-2 text-xs text-ash hover:text-kiwi disabled:opacity-50 cursor-pointer"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[rgba(137,233,0,0.15)]">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-night text-ash border-b border-[rgba(137,233,0,0.15)]">
            <tr>
              <th className="px-4 py-3 font-medium">Sender</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Submitted</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(137,233,0,0.1)] bg-night-100">
            {messages.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-ash">
                  No messages found for this filter.
                </td>
              </tr>
            ) : (
              messages.map((msg) => {
                const isBusy = busyId === msg.id;
                const replyHref = `mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(
                  `Re: ${msg.subject}`
                )}`;

                return (
                  <tr
                    key={msg.id}
                    className={`transition-colors hover:bg-night-200/70 ${
                      !msg.isRead ? "bg-kiwi/[0.03]" : ""
                    }`}
                  >
                    <td className="px-4 py-3.5 font-medium text-white">
                      {msg.name}
                    </td>
                    <td
                      className="px-4 py-3.5 text-xs text-ash"
                      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                    >
                      {msg.email}
                    </td>
                    <td className="px-4 py-3.5 text-gray-200 max-w-[220px] truncate">
                      {msg.subject}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ash whitespace-nowrap">
                      {new Date(msg.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          msg.isRead
                            ? "bg-night-200 text-ash border border-[rgba(137,233,0,0.15)]"
                            : "bg-kiwi/15 text-kiwi border border-kiwi/30"
                        }`}
                      >
                        {msg.isRead ? "Read" : "Unread"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleView(msg)}
                          title="View Message"
                          aria-label={`View message from ${msg.name}`}
                          className="rounded-lg border border-[rgba(137,233,0,0.15)] p-1.5 text-ash hover:border-kiwi/45 hover:text-kiwi cursor-pointer"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleToggleRead(msg)}
                          title={msg.isRead ? "Mark as Unread" : "Mark as Read"}
                          aria-label={
                            msg.isRead ? "Mark as Unread" : "Mark as Read"
                          }
                          className="rounded-lg border border-[rgba(137,233,0,0.15)] p-1.5 text-ash hover:border-kiwi/45 hover:text-kiwi disabled:opacity-50 cursor-pointer"
                        >
                          {msg.isRead ? (
                            <Mail size={14} />
                          ) : (
                            <MailOpen size={14} />
                          )}
                        </button>
                        <a
                          href={replyHref}
                          title="Open Reply Email"
                          aria-label={`Reply to ${msg.email}`}
                          className="rounded-lg border border-[rgba(137,233,0,0.15)] p-1.5 text-ash hover:border-kiwi/45 hover:text-kiwi"
                        >
                          <Reply size={14} />
                        </a>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(msg.id)}
                          title="Delete Message"
                          aria-label={`Delete message from ${msg.name}`}
                          className="rounded-lg border border-red-500/25 p-1.5 text-red-300 hover:bg-red-500/15 disabled:opacity-50 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-ash">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => void fetchMessages(filter, page - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[rgba(137,233,0,0.15)] px-3 py-1.5 hover:text-kiwi disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft size={14} />
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => void fetchMessages(filter, page + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[rgba(137,233,0,0.15)] px-3 py-1.5 hover:text-kiwi disabled:opacity-40 cursor-pointer"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      <MessageDetails
        message={selected}
        busyId={busyId}
        onClose={() => setSelected(null)}
        onToggleRead={(m) => void handleToggleRead(m)}
        onDelete={(id) => void handleDelete(id)}
      />
    </div>
  );
}
