"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Code2,
  FolderKanban,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Settings,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Messages", href: "/admin/messages", icon: MessageSquare },
  { label: "Hero", href: "/admin/hero", icon: Image },
  { label: "About", href: "/admin/about", icon: User },
  { label: "Skills", href: "/admin/skills", icon: Code2 },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Contact", href: "/admin/contact", icon: Mail },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsOpen(false);
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 rounded border border-night-300 bg-night-100/90 p-2 text-gray-300 backdrop-blur transition hover:border-kiwi/50 hover:text-kiwi lg:hidden"
        aria-label="Open admin navigation"
      >
        <Menu size={20} />
      </button>

      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-label="Close admin navigation overlay"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-night-300 bg-night-100/95 backdrop-blur transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-night-300 px-6">
          <Link
            href="/admin/dashboard"
            className="group flex items-center gap-3"
            onClick={() => setIsOpen(false)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded border border-kiwi/30 bg-kiwi/10 text-kiwi kiwi-glow">
              <LayoutDashboard size={19} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-100">
                Portfolio Admin
              </span>
              <span
                className="block text-xs text-kiwi/80"
                style={{ fontFamily: "var(--font-jetbrains), monospace" }}
              >
                control panel
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded p-2 text-gray-400 transition hover:bg-night-300 hover:text-kiwi lg:hidden"
            aria-label="Close admin navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "border border-kiwi/30 bg-kiwi/10 text-kiwi"
                    : "border border-transparent text-gray-400 hover:border-night-300 hover:bg-night-200 hover:text-gray-100"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-night-300 p-4">
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center gap-2 rounded border border-red-500/25 px-4 py-2.5 text-sm text-red-300 transition hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut size={16} />
            Sign out
          </button>
          <Link
            href="/"
            className="block rounded border border-night-300 px-4 py-2.5 text-sm text-gray-400 transition hover:border-kiwi/40 hover:text-kiwi"
          >
            Back to portfolio
          </Link>
        </div>
      </aside>
    </>
  );
}
