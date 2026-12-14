"use client";

import { Mail, MailOpen, Reply, Trash2, X } from "lucide-react";

export type AdminMessageItem = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

type MessageDetailsProps = {
  message: AdminMessageItem | null;
  busyId: string | null;
  onClose: () => void;
  onToggleRead: (msg: AdminMessageItem) => void;
  onDelete: (id: string) => void;
};

/** Modal inspector displaying complete sender message details and direct actions. */
export default function MessageDetails({
  message,
  busyId,
  onClose,
  onToggleRead,
  onDelete,
}: MessageDetailsProps) {
  if (!message) return null;

  const isBusy = busyId === message.id;
  const mailtoHref = `mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent(
    `Re: ${message.subject}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-message-subject"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-[rgba(137,233,0,0.25)] bg-night-100 p-6 shadow-2xl shadow-black/70 space-y-5"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(137,233,0,0.12)] pb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  message.isRead
                    ? "bg-night-200 text-ash border border-[rgba(137,233,0,0.15)]"
                    : "bg-kiwi/15 text-kiwi border border-kiwi/30"
                }`}
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                {message.isRead ? "Read" : "Unread"}
              </span>
              <span className="text-xs text-ash/70">
                {new Date(message.createdAt).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
            <h3
              id="admin-message-subject"
              className="text-lg sm:text-xl font-bold text-white break-words"
            >
              {message.subject}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close message details"
            className="rounded-lg border border-[rgba(137,233,0,0.15)] p-2 text-ash hover:text-kiwi cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="rounded-xl border border-[rgba(137,233,0,0.12)] bg-night p-4 text-sm space-y-1">
          <p className="text-white font-medium">{message.name}</p>
          <a
            href={`mailto:${message.email}`}
            className="text-kiwi hover:underline break-all text-xs"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            {message.email}
          </a>
        </div>

        <div className="max-h-72 overflow-y-auto rounded-xl border border-[rgba(137,233,0,0.12)] bg-night p-4 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap break-words">
          {message.message}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(137,233,0,0.12)]">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl bg-kiwi px-4 py-2 text-xs font-bold text-night hover:bg-kiwi-light transition-colors"
            >
              <Reply size={14} />
              Open Reply Email
            </a>

            <button
              type="button"
              disabled={isBusy}
              onClick={() => onToggleRead(message)}
              className="inline-flex items-center gap-2 rounded-xl border border-[rgba(137,233,0,0.2)] bg-night-200 px-4 py-2 text-xs font-medium text-white hover:border-kiwi/50 hover:text-kiwi disabled:opacity-50 cursor-pointer"
            >
              {message.isRead ? <Mail size={14} /> : <MailOpen size={14} />}
              {message.isRead ? "Mark as Unread" : "Mark as Read"}
            </button>
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={() => onDelete(message.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-300 hover:bg-red-500/20 disabled:opacity-50 cursor-pointer"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
