"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { LoadingIndicator } from "./loading-indicator";
import { NavLinks, useNavigate } from "./nav-links";

export function AppNavigation() {
  const { pathname, navigating, navigate } = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  if (pathname === "/login") return null;
  return (
    <>
      {navigating && <LoadingIndicator label="Loading page..." />}
      <aside className="app-sidebar" data-collapsed={collapsed}>
        <div className="app-sidebar-header">
          {!collapsed && <h2>Menu</h2>}
          <button
            type="button"
            className="app-sidebar-toggle"
            aria-expanded={!collapsed}
            aria-label="Sidebar"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={19} aria-hidden="true" />
            )}
          </button>
        </div>
        <NavLinks
          pathname={pathname}
          compact={collapsed}
          onNavigate={navigate}
        />
      </aside>
    </>
  );
}
