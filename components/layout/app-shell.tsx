import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar, DesktopUtilityBar } from "@/components/layout/app-topbar";

export async function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,153,0,0.10),transparent_22%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)]">
      <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <AppSidebar />
        <main className="min-w-0 flex-1 py-2">
          <AppTopbar />
          <DesktopUtilityBar />
          {children}
        </main>
      </div>
    </div>
  );
}
