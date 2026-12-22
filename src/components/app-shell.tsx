"use client";

import {
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

const subscribe = () => () => {};
const readSidebarOpen = () => !document.cookie.includes("sidebar_state=false");

/** Sidebar state for the admin shell. The saved choice is read in the browser
 * so that the root layout stays static. */
export function AppShell({ children }: { children: ReactNode }) {
  const savedOpen = useSyncExternalStore(
    subscribe,
    readSidebarOpen,
    () => true,
  );
  const [chosenOpen, setChosenOpen] = useState<boolean>();

  return (
    <TooltipProvider>
      <SidebarProvider
        open={chosenOpen ?? savedOpen}
        onOpenChange={setChosenOpen}
        style={
          {
            "--sidebar-width": "16rem",
            "--sidebar-width-icon": "3.5rem",
          } as CSSProperties
        }
      >
        {children}
      </SidebarProvider>
    </TooltipProvider>
  );
}
