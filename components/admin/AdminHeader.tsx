"use client";

import { usePathname } from "next/navigation";

const pageLabels: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/messages": "Messages",
  "/admin/hero": "Hero",
  "/admin/about": "About",
  "/admin/skills": "Skills",
  "/admin/experience": "Experience",
  "/admin/projects": "Projects",
  "/admin/contact": "Contact",
  "/admin/settings": "Settings",
};

export default function AdminHeader() {
  const pathname = usePathname();
  const label = pageLabels[pathname] ?? "Admin";

  return (
    <header className="sticky top-0 z-30 border-b border-night-300 bg-night/85 backdrop-blur">
      <div className="flex min-h-20 items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <div className="pl-12 lg:pl-0">
          <p
            className="text-xs uppercase tracking-[0.22em] text-kiwi/80"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            Admin
          </p>
          <h1 className="mt-1 text-xl font-semibold text-gray-100">{label}</h1>
        </div>

        <div className="hidden items-center gap-3 rounded border border-night-300 bg-night-100 px-4 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-kiwi kiwi-glow" />
          <span className="text-sm text-gray-300">Admin CMS</span>
        </div>
      </div>
    </header>
  );
}
