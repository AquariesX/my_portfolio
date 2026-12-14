import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Projects"
      description="Manage portfolio projects here."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {["Featured project", "Mobile app", "Web app"].map((project) => (
          <article
            key={project}
            className="rounded border border-night-300 bg-night p-4"
          >
            <div className="mb-4 aspect-video rounded bg-night-300" />
            <h3 className="font-semibold text-gray-100">{project}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Project image, stack, links, and case study content will be
              managed here later.
            </p>
          </article>
        ))}
      </div>
    </AdminPageCard>
  );
}
