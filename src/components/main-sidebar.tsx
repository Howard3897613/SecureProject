
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShieldAlert,
  ScanLine,
  Database,
  FileText,
  ClipboardCheck,
  Github,
  Shield,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vulnerabilities", label: "Vulnerabilities", icon: ShieldAlert },
  { href: "/audit", label: "Security Audit", icon: ScanLine },
  { href: "/database", label: "Database Security", icon: Database },
  { href: "/documentation", label: "Documentation", icon: FileText },
  { href: "/report", label: "Security Report", icon: ClipboardCheck },
];

export default function MainSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary text-primary-foreground">
            <Shield size={24} />
          </div>
          <h1 className="text-lg font-semibold font-headline">SecureCourseProject</h1>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))}
                  tooltip={link.label}
                  className="w-full justify-start"
                >
                  <a>
                    <link.icon className="size-4" />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <a href="https://github.com/firebase/genkit" target="_blank" rel="noopener noreferrer" className="w-full">
              <SidebarMenuButton tooltip="GitHub" className="w-full justify-start">
                  <Github className="size-4" />
                  <span>View on GitHub</span>
              </SidebarMenuButton>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
