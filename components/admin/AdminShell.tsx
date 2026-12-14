"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-night text-gray-100 grid-bg">
      <AdminSidebar />
      <div className="lg:pl-72">
        <AdminHeader />
        <main className="px-6 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
