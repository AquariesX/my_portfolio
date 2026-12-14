"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin } from "lucide-react";

type TimeSnapshot = {
  time: string;
  period: string;
  date: string;
};

function readPakistanTime(): TimeSnapshot {
  const now = new Date();
  const timeParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(now);

  const hour = timeParts.find((p) => p.type === "hour")?.value ?? "00";
  const minute = timeParts.find((p) => p.type === "minute")?.value ?? "00";
  const second = timeParts.find((p) => p.type === "second")?.value ?? "00";
  const dayPeriod = timeParts.find((p) => p.type === "dayPeriod")?.value ?? "";

  const date = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return {
    time: `${hour}:${minute}:${second}`,
    period: dayPeriod,
    date,
  };
}

/** Live digital clock locked to Asia/Karachi (PKT / UTC+5) for Mandi Bahauddin, Pakistan. */
export default function LiveClock() {
  const [snapshot, setSnapshot] = useState<TimeSnapshot | null>(null);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setSnapshot(readPakistanTime());
    }, 0);
    const interval = setInterval(() => {
      setSnapshot(readPakistanTime());
    }, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-kiwi"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          <Clock size={12} />
          Local Time
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-ash">
          <span className="h-2 w-2 rounded-full bg-kiwi animate-pulse" />
          PKT / UTC+5
        </span>
      </div>

      <div className="my-4">
        <div
          className="flex items-baseline gap-2"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
            {snapshot ? snapshot.time : "--:--:--"}
          </span>
          <span className="text-sm font-semibold text-kiwi">
            {snapshot ? snapshot.period : "--"}
          </span>
        </div>
        <p
          className="mt-1.5 text-xs text-ash"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          {snapshot ? snapshot.date : "Loading Asia/Karachi..."}
        </p>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-[rgba(137,233,0,0.12)] text-xs text-ash">
        <MapPin size={14} className="text-kiwi shrink-0" />
        <span>Mandi Bahauddin, Pakistan</span>
      </div>
    </div>
  );
}
