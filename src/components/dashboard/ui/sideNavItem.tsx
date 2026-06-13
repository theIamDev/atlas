"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface SideNavItemProps {
  title: string;
  icon?: React.ReactNode;
  route?: string;
  subItems?: any[];
}

const SideNavItem = ({
  title,
  icon,
  route,
  subItems = [],
}: SideNavItemProps) => {
  const pathname = usePathname();
  const hasSubItems = subItems && subItems.length > 0;
  const isChildActive = subItems?.some((sub) => sub.route === pathname);
  const isActive = pathname === route || isChildActive;

  const content = (
    <>
      {icon && (
        <span className="shrink-0 size-4 flex items-center justify-center opacity-80">
          {icon}
        </span>
      )}
      <span className="truncate font-medium text-[13px]">{title}</span>
      {hasSubItems && (
        <ChevronRight className="ml-auto h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 opacity-40" />
      )}
    </>
  );

  return (
    <Collapsible
      asChild
      defaultOpen={isChildActive}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        {hasSubItems ? (
          <>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                tooltip={title}
                className={
                  isActive
                    ? "bg-accent/60 text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
              >
                {content}
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub className="ml-3.5 border-l border-border/60">
                {subItems.map((sub) => (
                  <SidebarMenuSubItem key={sub.title}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === sub.route}
                    >
                      <Link href={sub.route} className="text-[12px] h-7">
                        {sub.title}
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </>
        ) : (
          <SidebarMenuButton
            asChild
            tooltip={title}
            isActive={isActive}
            className={
              isActive
                ? "bg-primary/5 text-primary border-r-2 border-primary rounded-none"
                : "text-muted-foreground hover:text-foreground"
            }
          >
            <Link href={route || "#"}>{content}</Link>
          </SidebarMenuButton>
        )}
      </SidebarMenuItem>
    </Collapsible>
  );
};

export default SideNavItem;
