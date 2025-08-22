import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar, MobileSidebarTrigger } from "@/components/layout/app-sidebar";
import { CalmingBackground } from "@/components/calming-background";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background relative">
        <CalmingBackground />
        <AppSidebar />
        <MobileSidebarTrigger />
        <main className="flex-1 p-4 md:p-8 overflow-auto z-10">
            <div className="w-full h-full max-w-6xl mx-auto animation-fade-in">
             {children}
            </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
