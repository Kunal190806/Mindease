import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar, MobileSidebarTrigger } from "@/components/layout/app-sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <AppSidebar />
        <MobileSidebarTrigger />
        <main className="flex-1 p-4 md:p-8 overflow-auto">
            <div className="w-full h-full max-w-6xl mx-auto">
             {children}
            </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
