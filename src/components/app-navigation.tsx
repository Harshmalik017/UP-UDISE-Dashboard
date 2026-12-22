"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  Menu,
  X,
  House,
  BarChart3,
  ListFilter,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { signOut } from "@/app/login/actions";
import { inactivityTimeRemaining } from "@/lib/inactivity";
import { SignOutPending } from "./signout-pending";
import { LoadingIndicator } from "./loading-indicator";

const primaryLinks = [
  { href: "/district-wise-gaps", label: "District-wise Gaps", Icon: House },
  { href: "/indicator-wise", label: "Indicator-Wise", Icon: ListFilter },
  { href: "/udise-plus", label: "UDISE+", Icon: BarChart3 },
];

const activityEvents: (keyof WindowEventMap)[] = [
  "pointerdown",
  "pointermove",
  "keydown",
  "touchstart",
  "scroll",
];

export function AppNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [navigating, startNavigation] = useTransition();
  const trigger = useRef<HTMLButtonElement>(null);
  const signOutForm = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (pathname === "/login") return;

    let lastActivityAt = Date.now();
    let timeout: number;
    let timedOut = false;

    const signOutIfInactive = () => {
      if (timedOut) return;
      const remaining = inactivityTimeRemaining(lastActivityAt, Date.now());
      if (remaining > 0) {
        scheduleSignOut();
        return;
      }
      timedOut = true;
      signOutForm.current?.requestSubmit();
    };

    const scheduleSignOut = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(
        signOutIfInactive,
        inactivityTimeRemaining(lastActivityAt, Date.now()),
      );
    };

    const recordActivity = () => {
      if (timedOut) return;
      lastActivityAt = Date.now();
      scheduleSignOut();
    };

    for (const event of activityEvents) {
      window.addEventListener(event, recordActivity, { passive: true });
    }
    document.addEventListener("visibilitychange", signOutIfInactive);
    scheduleSignOut();

    return () => {
      window.clearTimeout(timeout);
      for (const event of activityEvents) {
        window.removeEventListener(event, recordActivity);
      }
      document.removeEventListener("visibilitychange", signOutIfInactive);
    };
  }, [pathname]);

  if (pathname === "/login") return null;
  const links = (compact = false) => (
    <nav aria-label="Main navigation" className="top-nav-links flex-col">
      {primaryLinks.map(({ href, label, Icon }) => {
        const isCurrent = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            title={compact ? label : undefined}
            className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold !text-orange-950 !no-underline hover:bg-orange-100 aria-[current=page]:bg-orange-800 aria-[current=page]:!text-white"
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
              setOpen(false);
              if (pathname !== href) startNavigation(() => router.push(href));
            }}
          >
            <Icon size={18} className="shrink-0" aria-hidden="true" />
            <span className={compact ? "sr-only" : undefined}>{label}</span>
            {href === "/indicator-wise" && (
              <span className={compact ? "sr-only" : "nav-bottom-pill"}>
                (Bottom-15)
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
  return (
    <>
      <form ref={signOutForm} action={signOut}>
        <SignOutPending />
      </form>
      {navigating && <LoadingIndicator label="Loading page..." />}
      <aside
        className={`app-sidebar sticky top-[4.5rem] hidden h-[calc(100dvh-4.5rem)] shrink-0 self-start overflow-y-auto rounded-2xl border border-orange-200 bg-orange-50 p-2 shadow-sm lg:block ${collapsed ? "w-16" : "w-52"}`}
      >
        <div className="mb-2 flex min-h-11 items-center justify-between gap-2 border-b border-orange-200 px-1 pb-2">
          {!collapsed && (
            <h2 className="!m-0 !text-sm !font-bold text-orange-950">Menu</h2>
          )}
          <button
            type="button"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-orange-900 hover:bg-orange-100"
            aria-label="Compact sidebar"
            aria-pressed={collapsed}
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
        {links(collapsed)}
      </aside>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger ref={trigger} className="mobile-menu control">
          <Menu size={18} /> Menu
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="drawer-backdrop" />
          <Dialog.Popup className="mobile-drawer" finalFocus={trigger}>
            <Dialog.Title className="text-panel-heading">
              Dashboard navigation
            </Dialog.Title>
            <Dialog.Close className="control dialog-close">
              <X size={18} /> Close menu
            </Dialog.Close>
            {links()}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
