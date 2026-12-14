import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Contact"
      description="Manage contact details, social links, and form message settings here."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {["Email address", "LinkedIn URL", "GitHub URL", "Contact form"].map(
          (field) => (
            <label key={field} className="block">
              <span className="mb-2 block text-sm text-gray-300">{field}</span>
              <input
                type="text"
                disabled
                placeholder="Editable in a later phase"
                className="w-full rounded border border-night-300 bg-night px-4 py-3 text-sm text-gray-500 outline-none"
              />
            </label>
          ),
        )}
      </div>
    </AdminPageCard>
  );
}
