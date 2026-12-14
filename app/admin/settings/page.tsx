import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Settings"
      description="Manage portfolio settings, admin preferences, and publishing options here."
    >
      <div className="space-y-4">
        {["Site status", "SEO defaults", "Theme preferences"].map((setting) => (
          <div
            key={setting}
            className="flex items-center justify-between rounded border border-night-300 bg-night p-4"
          >
            <div>
              <p className="font-medium text-gray-100">{setting}</p>
              <p className="text-sm text-gray-500">Configuration UI coming soon</p>
            </div>
            <span className="rounded bg-night-300 px-3 py-1 text-xs text-gray-400">
              Locked
            </span>
          </div>
        ))}
      </div>
    </AdminPageCard>
  );
}
