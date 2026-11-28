export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ContactEnquiryRow } from "@/src/lib/supabase/types";
import { Mail, Phone, User, Clock } from "lucide-react";
import { StatusBadge, AdminPageHeader } from "@/src/components/admin/admin-ui";
import { AdminStatusAction } from "@/src/components/admin/admin-status-action";

export default async function ContactsPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("contact_enquiries" as never) as ReturnType<typeof sb.from>)
    .select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as ContactEnquiryRow[];

  return (
    <div>
      <AdminPageHeader title="Contact Enquiries" count={rows.length} icon={Mail} />

      {rows.length === 0 && (
        <p className="text-sm text-[#64748B] py-8 text-center">No contact enquiries yet.</p>
      )}

      <div className="space-y-5">
        {rows.map((row) => (
          <div key={row.id} className="bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">

            {/* Header bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#F7F9FC] border-b border-[#EAF4FC]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-semibold text-sm text-[#14243D]">{row.full_name}</span>
                <StatusBadge status={row.status} />
                <span className="flex items-center gap-1 text-xs text-[#64748B]">
                  <Clock className="w-3 h-3" />
                  {new Date(row.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <AdminStatusAction id={row.id} table="contact_enquiries" current={row.status} options={["new", "read", "replied"]} />
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#EAF4FC]">

              {/* Contact details */}
              <div className="p-4 sm:p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-3">Contact Details</p>
                <div className="flex items-center gap-2 text-sm text-[#14243D]">
                  <User className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                  <span className="font-semibold">{row.full_name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#64748B]">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <a href={`mailto:${row.email}`} className="hover:text-[#0878D1] transition-colors break-all">{row.email}</a>
                </div>
                {row.phone && (
                  <div className="flex items-center gap-2 text-sm text-[#64748B]">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <a href={`tel:${row.phone}`} className="hover:text-[#0878D1] transition-colors">{row.phone}</a>
                  </div>
                )}
              </div>

              {/* Subject + Message */}
              <div className="lg:col-span-2 p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-3">Message</p>
                <p className="text-sm font-bold text-[#082C63] mb-3">{row.subject}</p>
                <div className="bg-[#F7F9FC] rounded-xl border border-[#EAF4FC] p-4">
                  <p className="text-sm text-[#14243D] leading-relaxed whitespace-pre-wrap">{row.message}</p>
                </div>
                {/* Quick reply link */}
                <div className="mt-4">
                  <a
                    href={`mailto:${row.email}?subject=Re: ${encodeURIComponent(row.subject)}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#EAF4FC] border border-[#D1E4F5] text-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#D1E4F5] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" /> Reply via Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
