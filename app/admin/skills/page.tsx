import AdminPageCard from "@/components/admin/AdminPageCard";
import { requireAdminPage } from "@/lib/admin-guard";

export const dynamic = "force-dynamic";

const skills = ["Flutter", "Next.js", "TypeScript", "Tailwind CSS"];

export default async function AdminSkillsPage() {
  await requireAdminPage();
  return (
    <AdminPageCard
      title="Skills"
      description="Manage skills and technology stack here."
    >
      <div className="overflow-hidden rounded border border-night-300">
        <table className="w-full text-left text-sm">
          <thead className="bg-night text-gray-400">
            <tr>
              <th className="px-4 py-3 font-medium">Skill</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-night-300 bg-night-100">
            {skills.map((skill) => (
              <tr key={skill}>
                <td className="px-4 py-3 text-gray-100">{skill}</td>
                <td className="px-4 py-3 text-gray-400">Technology</td>
                <td className="px-4 py-3 text-kiwi">Placeholder</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminPageCard>
  );
}
