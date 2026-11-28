import type { LucideIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

// ─── Page Header ──────────────────────────────────────────────────────────────
export function AdminPageHeader({
  title, count, icon: Icon, children, action,
}: {
  title: string;
  count?: number;
  icon?: LucideIcon;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3 min-w-0">
        {Icon && (
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EAF4FC] flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0878D1]" />
          </div>
        )}
        <div className="min-w-0">
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] truncate">{title}</h1>
          {count !== undefined && (
            <p className="text-xs sm:text-sm text-[#64748B]">{count} record{count !== 1 ? "s" : ""}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap shrink-0">
        {children}
        {action}
      </div>
    </div>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────────
export function AdminTable({
  headers, children, empty,
}: {
  headers: string[];
  children?: React.ReactNode;
  empty?: string;
}) {
  const hasRows = !!children;
  return (
    <div className="bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">
      {/* Scroll hint on mobile */}
      <div className="lg:hidden px-4 py-2 bg-[#F7F9FC] border-b border-[#EAF4FC] text-xs text-[#64748B]">
        ← Scroll to see all columns
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left" style={{ minWidth: `${headers.length * 120}px` }}>
          <thead>
            <tr className="border-b border-[#EAF4FC] bg-[#F7F9FC]">
              {headers.map((h) => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hasRows ? children : (
              <tr>
                <td colSpan={headers.length} className="px-4 py-10 text-center text-sm text-[#64748B]">
                  {empty ?? "No records."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
const statusColours: Record<string, string> = {
  new:         "bg-blue-100 text-blue-700",
  read:        "bg-slate-100 text-slate-600",
  replied:     "bg-green-100 text-green-700",
  pending:     "bg-amber-100 text-amber-700",
  confirmed:   "bg-blue-100 text-blue-700",
  completed:   "bg-green-100 text-green-700",
  cancelled:   "bg-red-100 text-red-600",
  received:    "bg-blue-100 text-blue-700",
  reviewing:   "bg-purple-100 text-purple-700",
  shortlisted: "bg-indigo-100 text-indigo-700",
  rejected:    "bg-red-100 text-red-600",
  hired:       "bg-green-100 text-green-700",
  paid:        "bg-green-100 text-green-700",
  processing:  "bg-blue-100 text-blue-700",
  shipped:     "bg-indigo-100 text-indigo-700",
  delivered:   "bg-green-100 text-green-700",
  refunded:    "bg-orange-100 text-orange-700",
  published:   "bg-green-100 text-green-700",
  draft:       "bg-slate-100 text-slate-600",
  active:      "bg-green-100 text-green-700",
  bestseller:  "bg-amber-100 text-amber-700",
  sale:        "bg-red-100 text-red-600",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn(
      "inline-block text-xs font-semibold px-2.5 py-1 rounded-full capitalize whitespace-nowrap",
      statusColours[status] ?? "bg-slate-100 text-slate-600"
    )}>
      {status}
    </span>
  );
}

// ─── Form Field ───────────────────────────────────────────────────────────────
export function AdminField({
  label, required, error, hint, children, className,
}: {
  label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="text-sm font-medium text-[#14243D]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-[#64748B]">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Input / Textarea / Select ────────────────────────────────────────────────
export const adminInput     = "w-full h-10 px-3 rounded-xl border border-[#D1E4F5] text-sm text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1] bg-white";
export const adminTextarea  = "w-full px-3 py-2.5 rounded-xl border border-[#D1E4F5] text-sm text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1] bg-white resize-y min-h-[100px]";
export const adminSelect    = "w-full h-10 px-3 rounded-xl border border-[#D1E4F5] text-sm text-[#14243D] focus:outline-none focus:ring-2 focus:ring-[#0878D1] bg-white";

// ─── Save Button ──────────────────────────────────────────────────────────────
export function SaveButton({ loading, label = "Save" }: { loading?: boolean; label?: string }) {
  return (
    <button type="submit" disabled={loading}
      className="px-5 sm:px-6 h-10 bg-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#0878D1] transition-colors disabled:opacity-60 flex items-center gap-2 whitespace-nowrap"
      style={{ color: "#ffffff" }}>
      {loading ? "Saving…" : label}
    </button>
  );
}

// ─── Delete Button ────────────────────────────────────────────────────────────
export function DeleteButton({ onClick, label = "Delete" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick}
      className="px-4 h-10 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-100 transition-colors">
      {label}
    </button>
  );
}
