import { AdminSidebar } from "@/src/components/admin/admin-sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F7F9FC] font-sans">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile top bar spacer — clears the floating menu button */}
        <div className="lg:hidden h-14 shrink-0" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
