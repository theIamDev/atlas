"use client";

import React, { useMemo } from "react";
import {
  X,
  LogOut,
  ShieldCheck,
  ChevronsUpDown,
  Search,
  Sparkles,
  Command,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  useSidebar,
  SidebarSeparator,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import SideNavItem from "../ui/sideNavItem";
import Menu from "./config/menuConfig";
import { MenuItem } from "./config/menuType";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import { useRouter } from "next/navigation";

const DashboardSideMenu = () => {
  const { user } = useSession();
  const { setOpenMobile, isMobile, state } = useSidebar();
  const router = useRouter();
  const isCollapsed = state === "collapsed";

  const finalMenu = useMemo(() => {
    if (!user?.role) return { main: [], settings: [] };
    const filterMenu = (menu: MenuItem[]): MenuItem[] => {
      return menu
        .filter((item) => item.access.includes(user?.role!))
        .map((item) => ({
          ...item,
          subItems: item.subItems ? filterMenu(item.subItems) : [],
        }));
    };
    return { main: filterMenu(Menu.main), settings: filterMenu(Menu.settings) };
  }, [user?.role]);

  return (
    <Sidebar
      collapsible="icon"
      className="border-r bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-xl"
    >
      {/* 1. BRAND HEADER + MOBILE CLOSE */}
      <SidebarHeader className="h-14 px-4 border-b border-border/50 flex flex-row items-center justify-between">
        <SidebarMenu className="flex-1">
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="px-0 hover:bg-transparent">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-black shadow-sm shrink-0">
                <Command className="size-4" />
              </div>

              {/* Desktop Expanded or Mobile view */}
              {(!isCollapsed || isMobile) && (
                <div className="flex flex-col gap-0.5 ml-3 text-left overflow-hidden">
                  <span className="font-bold text-[14px] leading-tight tracking-tight text-slate-900 dark:text-slate-100 truncate">
                    {user?.organisation_name || "Enterprise"}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest truncate">
                    {user?.location_name || "Workspace"}
                  </span>
                </div>
              )}

              {!isCollapsed && !isMobile && (
                <ChevronsUpDown className="ml-auto size-3 opacity-30" />
              )}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* MOBILE ONLY: CLOSE BUTTON */}
        {isMobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpenMobile(false)}
            className="h-8 w-8 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <X className="size-5" />
          </Button>
        )}
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 gap-0 scrollbar-none">
        {/* 2. COMMAND SEARCH TRIGGER */}
        {(!isCollapsed || isMobile) && (
          <div className="mb-6 px-1">
            <Button
              variant="outline"
              className="w-full justify-between h-8 px-2.5 font-normal text-muted-foreground bg-white dark:bg-slate-900 border-border/50 shadow-sm"
              onClick={() => {}}
            >
              <div className="flex items-center gap-2">
                <Search className="size-3.5" />
                <span className="text-[12px]">Quick search...</span>
              </div>
              <kbd className="hidden sm:inline-flex h-4 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[9px] font-medium opacity-100">
                ⌘K
              </kbd>
            </Button>
          </div>
        )}

        {/* 3. MAIN NAVIGATION */}
        <SidebarGroup className="p-0">
          {(!isCollapsed || isMobile) && (
            <SidebarGroupLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
              Workspace
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {finalMenu.main.map((item) => (
                <SideNavItem key={item.title} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-6 opacity-50" />

        {/* 4. SYSTEM NAVIGATION */}
        <SidebarGroup className="p-0">
          {(!isCollapsed || isMobile) && (
            <SidebarGroupLabel className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
              Management
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {finalMenu.settings.map((item) => (
                <SideNavItem key={item.title} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* 5. PRO FEATURE (Hidden on small desktop collapsed) */}
        {(!isCollapsed || isMobile) && (
          <div className="mt-8 px-2 py-3 rounded-xl bg-gradient-to-br from-indigo-500/5 to-sky-500/5 border border-sky-500/10">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="size-3 text-sky-500" />
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                Core Updates
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              New lead analytics engine is now active.
            </p>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-3 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
        {/* 6. SYSTEM HEALTH */}
        {(!isCollapsed || isMobile) && (
          <div className="flex items-center gap-2 px-2 mb-4">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-tighter">
              All Systems Operational
            </span>
          </div>
        )}

        {/* 7. USER PROFILE CARD */}
        {(!isCollapsed || isMobile) && (
          <div className="flex items-center gap-3 px-2 py-2 mb-2 bg-slate-100/50 dark:bg-slate-800/50 rounded-lg border border-border/20">
            <Avatar className="h-8 w-8 border border-white dark:border-slate-800 shadow-sm">
              <AvatarFallback className="text-[10px] font-bold bg-slate-200 dark:bg-slate-700">
                {user?.first_name?.[0] ?? "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold truncate">
                {user?.first_name}
              </span>
              <div className="flex items-center gap-1 opacity-60">
                <ShieldCheck size={10} className="text-sky-500" />
                <span className="text-[9px] font-bold uppercase truncate">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 8. SIGN OUT */}
        <Button
          variant="ghost"
          onClick={() => router.push("/auth/logout")}
          className={`w-full justify-start gap-3 h-9 text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all ${isCollapsed && !isMobile ? "px-0 justify-center" : "px-3"}`}
        >
          <LogOut className="size-4" />
          {(!isCollapsed || isMobile) && (
            <span className="text-xs font-bold uppercase tracking-tight">
              Log out
            </span>
          )}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSideMenu;
