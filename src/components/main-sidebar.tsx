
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
  LogOut,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { signOutUser } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useUser } from "@/firebase";

const links = [
  { href: "/", label: "儀表板", icon: LayoutDashboard },
  { href: "/vulnerabilities", label: "漏洞", icon: ShieldAlert },
  { href: "/audit", label: "安全稽核", icon: ScanLine },
  { href: "/database", label: "資料庫安全", icon: Database },
  { href: "/documentation", label: "文件", icon: FileText },
  { href: "/report", label: "安全報告", icon: ClipboardCheck },
];

export default function MainSidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  const handleSignOut = async () => {
    await signOutUser();
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary text-primary-foreground">
            <Shield size={24} />
          </div>
          <h1 className="text-lg font-semibold font-headline">安全課程專案</h1>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        {user && (
          <div className="flex items-center gap-3 px-2 py-4">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
              <AvatarFallback>
                {user.displayName ? user.displayName[0] : 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">
                {user.displayName}
              </span>
              <span className="text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </div>
        )}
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
            <SidebarMenuButton onClick={handleSignOut} tooltip="登出" className="w-full justify-start">
                <LogOut className="size-4" />
                <span>登出</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <a href="https://github.com/firebase/genkit" target="_blank" rel="noopener noreferrer" className="w-full">
              <SidebarMenuButton tooltip="GitHub" className="w-full justify-start">
                  <Github className="size-4" />
                  <span>在 GitHub 上查看</span>
              </SidebarMenuButton>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
