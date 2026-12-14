import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Experience"
      description="Manage work history, roles, timelines, and responsibilities here."
    >
      <div className="space-y-3">
        {["Current role", "Previous role", "Freelance work"].map((role) => (
          <div
            key={role}
            className="flex flex-col gap-2 rounded border border-night-300 bg-night p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-gray-100">{role}</p>
              <p className="text-sm text-gray-500">Timeline and details later</p>
            </div>
            <span className="w-fit rounded bg-kiwi/10 px-3 py-1 text-xs text-kiwi">
              Draft
            </span>
          </div>
        ))}
      </div>
    </AdminPageCard>
  );
}
