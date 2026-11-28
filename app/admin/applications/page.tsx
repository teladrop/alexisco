export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { JobApplicationRow } from "@/src/lib/supabase/types";
import { Users, Download } from "lucide-react";
import { StatusBadge, AdminPageHeader } from "@/src/components/admin/admin-ui";
import { AdminStatusAction } from "@/src/components/admin/admin-status-action";

export default async function ApplicationsPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("job_applications" as never) as ReturnType<typeof sb.from>)
    .select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as JobApplicationRow[];

  return (
    <div>
      <AdminPageHeader title="Job Applications" count={rows.length} icon={Users} />

      {/* Mobile cards */}
      <div className="lg:hidden space-y-3">
        {rows.length === 0 && <p className="text-sm text-[#64748B] py-8 text-center">No job applications yet.</p>}
        {rows.map((row) => (
          <div key={row.id} className="bg-white rounded-2xl border border-[#D1E4F5] p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-sm text-[#14243D]">{row.full_name}</p>
                <p className="text-xs text-[#64748B]">{row.email}</p>
              </div>
              <StatusBadge status={row.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="font-medium text-[#082C63]">Position</span><p className="text-[#64748B]">{row.position}</p></div>
              <div><span className="font-medium text-[#082C63]">Location</span><p className="text-[#64748B]">{row.applicant_location}</p></div>
              <div><span className="font-medium text-[#082C63]">Type</span><p className="text-[#64748B]">{row.employment_type}</p></div>
              <div><span className="font-medium text-[#082C63]">Applied</span><p className="text-[#64748B]">{new Date(row.created_at).toLocaleDateString("en-GB")}</p></div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#EAF4FC]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#64748B]">{row.app_ref}</span>
                {row.cv_url && (
                  <a href={`/api/admin/cv-download?path=${encodeURIComponent(row.cv_url)}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0878D1]">
                    <Download className="w-3.5 h-3.5" /> CV
                  </a>
                )}
              </div>
              <AdminStatusAction id={row.id} table="job_applications" current={row.status} options={["received","reviewing","shortlisted","rejected","hired"]} />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead>
              <tr className="border-b border-[#EAF4FC] bg-[#F7F9FC]">
                {["Ref","Name","Position","Location","Applied","CV","Status","Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-[#64748B]">No job applications yet.</td></tr>}
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-[#EAF4FC] hover:bg-[#F7F9FC] transition-colors">
                  <td className="px-4 py-3 text-xs font-mono text-[#64748B]">{row.app_ref}</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#14243D]"><div>{row.full_name}</div><div className="text-xs text-[#64748B]">{row.email}</div></td>
                  <td className="px-4 py-3 text-sm text-[#64748B]">{row.position}</td>
                  <td className="px-4 py-3 text-xs text-[#64748B]">{row.applicant_location}</td>
                  <td className="px-4 py-3 text-xs text-[#64748B] whitespace-nowrap">{new Date(row.created_at).toLocaleDateString("en-GB")}</td>
                  <td className="px-4 py-3">
                    {row.cv_url ? (
                      <a href={`/api/admin/cv-download?path=${encodeURIComponent(row.cv_url)}`} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0878D1] hover:text-[#082C63]">
                        <Download className="w-3.5 h-3.5" /> CV
                      </a>
                    ) : <span className="text-xs text-[#64748B]">—</span>}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                  <td className="px-4 py-3"><AdminStatusAction id={row.id} table="job_applications" current={row.status} options={["received","reviewing","shortlisted","rejected","hired"]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
