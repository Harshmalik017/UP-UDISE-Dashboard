"use client";

import Link from "next/link";
import { BookOpen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { LoadingIndicator } from "./loading-indicator";
import { primaryLinks, useNavigate } from "./nav-links";

export function AppNavigation() {
  const { pathname, navigating, navigate } = useNavigate();
  const { setOpenMobile } = useSidebar();

  if (pathname === "/login") return null;
  return (
    <>
      {navigating && <LoadingIndicator label="Loading page..." />}
      <Sidebar collapsible="icon">
        <SidebarHeader className="h-(--header-height) flex-row items-center justify-between border-b border-sidebar-border px-3 group-data-[collapsible=icon]:px-2">
          <Link href="/" className="brand text-sidebar-foreground">
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span className="truncate group-data-[collapsible=icon]:sr-only">
              Education insights
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:hidden"
            aria-label="Close menu"
            onClick={() => setOpenMobile(false)}
          >
            <X aria-hidden="true" />
          </Button>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <nav aria-label="Main navigation">
                <SidebarMenu className="gap-1">
                  {primaryLinks.map(({ href, label, Icon }) => (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        isActive={pathname === href}
                        tooltip={label}
                        className="h-10 font-medium data-active:shadow-[inset_3px_0_0_var(--palette-accent-orange)]"
                        render={
                          <Link
                            href={href}
                            aria-current={
                              pathname === href ? "page" : undefined
                            }
                            className="text-sidebar-foreground no-underline"
                            onClick={(event) => {
                              if (
                                event.button !== 0 ||
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey
                              )
                                return;
                              event.preventDefault();
                              setOpenMobile(false);
                              navigate(href);
                            }}
                          />
                        }
                      >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                        {href === "/indicator-wise" && (
                          <span className="nav-bottom-pill group-data-[collapsible=icon]:sr-only">
                            (Bottom-15)
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </nav>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </>
  );
}
