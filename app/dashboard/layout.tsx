import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#070A12]" />
        <div className="absolute inset-0 opacity-90 bg-[radial-gradient(900px_circle_at_15%_10%,rgba(124,58,237,.35),transparent_50%),radial-gradient(900px_circle_at_85%_0%,rgba(34,211,238,.22),transparent_55%),radial-gradient(900px_circle_at_70%_80%,rgba(16,185,129,.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/35 to-black/70" />
      </div>

      <div className="flex">
        <Sidebar />

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-6xl p-6 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}