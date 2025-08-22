"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BookHeart,
  Wind,
  Brain,
  HeartHandshake,
  Sparkles,
  Mic,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "../theme-switcher";
import { useEffect, useState } from "react";

const menuItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/journal", icon: BookHeart, label: "Mood Journal" },
  { href: "/breathing", icon: Wind, label: "Breathing" },
  { href: "/meditation", icon: Brain, label: "Meditation" },
  { href: "/gratitude", icon: HeartHandshake, label: "Gratitude" },
  { href: "/companion", icon: Sparkles, label: "AI Companion" },
  { href: "/voice-assistant", icon: Mic, label: "Voice Assistant" },
  { href: "/privacy", icon: ShieldCheck, label: "Privacy" },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-primary"><path d="M12 2a10 10 0 1 0 10 10c0-4.42-4-8-4-8s-4 3.58-4 8a4 4 0 1 1-8 0c0-4.42 4-8 4-8s4 3.58 4 8z"></path></svg>
                <h1 className="text-xl font-headline font-semibold">MindEase</h1>
            </div>
            {isMounted && <ThemeSwitcher />}
        </div>
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Button
              asChild
              variant={pathname === item.href ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <Link href={item.href}>
                <item.icon className="mr-2 h-5 w-5" />
                {item.label}
              </Link>
            </Button>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}

export function MobileSidebarTrigger() {
    return (
        <div className="md:hidden p-2 absolute top-2 left-2 z-50">
            <SidebarTrigger />
        </div>
    )
}
