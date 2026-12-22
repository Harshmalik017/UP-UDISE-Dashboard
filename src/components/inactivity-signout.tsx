"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/login/actions";
import { inactivityTimeRemaining } from "@/lib/inactivity";
import { SignOutPending } from "./signout-pending";

const activityEvents: (keyof WindowEventMap)[] = [
  "pointerdown",
  "pointermove",
  "keydown",
  "touchstart",
  "scroll",
];

/** Signs the user out after the inactivity timeout, on any page but sign-in. */
export function InactivitySignOut() {
  const pathname = usePathname();
  const signOutForm = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (pathname === "/login") return;

    let lastActivityAt = Date.now();
    let timeout: number;
    let timedOut = false;

    const scheduleSignOut = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(
        signOutIfInactive,
        inactivityTimeRemaining(lastActivityAt, Date.now()),
      );
    };

    function signOutIfInactive() {
      if (timedOut) return;
      if (inactivityTimeRemaining(lastActivityAt, Date.now()) > 0) {
        scheduleSignOut();
        return;
      }
      timedOut = true;
      signOutForm.current?.requestSubmit();
    }

    // The pending timer re-arms itself from lastActivityAt when it fires early.
    const recordActivity = () => {
      if (!timedOut) lastActivityAt = Date.now();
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
  return (
    <form ref={signOutForm} action={signOut}>
      <SignOutPending />
    </form>
  );
}
