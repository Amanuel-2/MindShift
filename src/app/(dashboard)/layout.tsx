import { AuthSessionProvider } from "@/components/providers/session-provider";
import { DashboardNav } from "@/components/layout/dashboard-nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthSessionProvider>
      <div className="min-h-full">
        <DashboardNav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </div>
    </AuthSessionProvider>
  );
}
