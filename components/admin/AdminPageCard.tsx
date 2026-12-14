import type { ReactNode } from "react";

type AdminPageCardProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AdminPageCard({
  title,
  description,
  children,
}: AdminPageCardProps) {
  return (
    <section className="space-y-6">
      <div>
        <p
          className="text-sm uppercase tracking-[0.22em] text-kiwi/80"
          style={{ fontFamily: "var(--font-jetbrains), monospace" }}
        >
          Portfolio CMS
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-100">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
          {description}
        </p>
      </div>

      <div className="rounded border border-night-300 bg-night-100/80 p-5 shadow-2xl shadow-black/20 card-glow">
        {children}
      </div>
    </section>
  );
}
