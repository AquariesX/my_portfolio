import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminHeroPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Hero"
      description="Manage hero section content here."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border border-night-300 bg-night p-4">
          <p className="text-sm text-gray-400">Headline</p>
          <p className="mt-2 text-lg font-semibold text-gray-100">
            Software Engineer & Flutter Developer
          </p>
        </div>
        <div className="rounded border border-night-300 bg-night p-4">
          <p className="text-sm text-gray-400">Primary action</p>
          <p className="mt-2 text-lg font-semibold text-gray-100">
            View Projects
          </p>
        </div>
      </div>
    </AdminPageCard>
  );
}
