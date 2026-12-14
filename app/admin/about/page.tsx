import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminAboutPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="About"
      description="Manage about section bio, highlights, and profile details here."
    >
      <div className="space-y-4">
        <div className="h-28 rounded border border-dashed border-night-300 bg-night p-4 text-sm text-gray-500">
          About biography editor placeholder
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {["Experience", "Focus", "Location"].map((item) => (
            <div key={item} className="rounded border border-night-300 bg-night p-4">
              <p className="text-sm font-medium text-gray-300">{item}</p>
              <p className="mt-1 text-xs text-gray-500">Editable later</p>
            </div>
          ))}
        </div>
      </div>
    </AdminPageCard>
  );
}
