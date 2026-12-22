"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X, House, BarChart3 } from "lucide-react";
import { signOut } from "@/app/login/actions";
import { inactivityTimeRemaining } from "@/lib/inactivity";

const primaryLinks = [
  { href: "/equity-planning", label: "Equity Planning", Icon: House },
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
  const [open, setOpen] = useState(false);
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
  const links = (
    <nav aria-label="Main navigation" className="top-nav-links">
      {primaryLinks.map(({ href, label, Icon }) => {
        const isCurrent = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            <Icon size={17} aria-hidden="true" /> {label}
          </Link>
        );
      })}
    </nav>
  );
  const signOutControl = (className = "nav-signout-card") => (
    <form action={signOut} className={className}>
      <button className="nav-signout" type="submit">
        Sign out
      </button>
    </form>
  );
  return (
    <>
      <form ref={signOutForm} action={signOut} hidden />
      <div className="desktop-nav">{links}</div>
      {signOutControl("nav-signout-card desktop-signout")}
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
            {links}
            {signOutControl()}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
