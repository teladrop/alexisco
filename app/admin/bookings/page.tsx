export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { BookingRequestRow } from "@/src/lib/supabase/types";
import { CalendarDays, Mail, Phone, MapPin, Clock, Home, Ruler, FileText } from "lucide-react";
import { StatusBadge, AdminPageHeader } from "@/src/components/admin/admin-ui";
import { AdminStatusAction } from "@/src/components/admin/admin-status-action";

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2">
      <Icon className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" />
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">{label}</p>
        <p className="text-sm text-[#14243D] leading-snug">{value}</p>
      </div>
    </div>
  );
}

export default async function BookingsPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("booking_requests" as never) as ReturnType<typeof sb.from>)
    .select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as BookingRequestRow[];

  return (
    <div>
      <AdminPageHeader title="Booking Requests" count={rows.length} icon={CalendarDays} />

      {rows.length === 0 && (
        <p className="text-sm text-[#64748B] py-8 text-center">No booking requests yet.</p>
      )}

      <div className="space-y-5">
        {rows.map((row) => (
          <div key={row.id} className="bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">

            {/* Header bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#F7F9FC] border-b border-[#EAF4FC]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono text-xs font-bold text-[#082C63] bg-[#EAF4FC] px-2 py-1 rounded-lg">{row.booking_ref}</span>
                <span className="font-semibold text-sm text-[#14243D]">{row.full_name}</span>
                <StatusBadge status={row.status} />
                <span className="flex items-center gap-1 text-xs text-[#64748B]">
                  <Clock className="w-3 h-3" />
                  {new Date(row.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <AdminStatusAction id={row.id} table="booking_requests" current={row.status} options={["pending", "confirmed", "completed", "cancelled"]} />
            </div>

            {/* Body: 3-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAF4FC]">

              {/* Contact */}
              <div className="p-4 sm:p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-3">Contact</p>
                <InfoItem icon={Mail} label="Email" value={row.email} />
                <InfoItem icon={Phone} label="Phone" value={row.phone} />
                <div className="pt-2">
                  <a
                    href={`mailto:${row.email}?subject=Re: Booking ${row.booking_ref}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EAF4FC] border border-[#D1E4F5] text-[#082C63] rounded-lg text-xs font-semibold hover:bg-[#D1E4F5] transition-colors"
                  >
                    <Mail className="w-3 h-3" /> Reply
                  </a>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-4 sm:p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-3">Service Details</p>
                <InfoItem icon={CalendarDays} label="Service" value={row.service} />
                <InfoItem icon={Home} label="Property Type" value={row.property_type} />
                <InfoItem icon={Ruler} label="Property Size" value={row.property_size} />
              </div>

              {/* Scheduling + Location */}
              <div className="p-4 sm:p-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-3">Scheduling</p>
                <InfoItem icon={CalendarDays} label="Preferred Date" value={row.preferred_date} />
                <InfoItem icon={Clock} label="Preferred Time" value={row.preferred_time} />
                <InfoItem icon={MapPin} label="Location" value={row.location} />
              </div>
            </div>

            {/* Special Instructions — full width if present */}
            {row.instructions && (
              <div className="px-4 sm:px-6 pb-5 pt-0 border-t border-[#EAF4FC]">
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" /> Special Instructions
                  </p>
                  <div className="bg-[#F7F9FC] rounded-xl border border-[#EAF4FC] p-4">
                    <p className="text-sm text-[#14243D] leading-relaxed whitespace-pre-wrap">{row.instructions}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
