"use client";

import { Dialog } from "@base-ui/react/dialog";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/login/actions";
import { SignOutPending } from "./signout-pending";

export function HeaderSignOut() {
  const pathname = usePathname();
  if (pathname === "/login") return null;

  return (
    <Dialog.Root>
      <Dialog.Trigger className="nav-signout">Sign out</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop" />
        <Dialog.Popup className="indicator-dialog signout-dialog">
          <Dialog.Title>Sign out?</Dialog.Title>
          <Dialog.Description>
            You will need to sign in again to access the dashboard.
          </Dialog.Description>
          <div className="signout-dialog-actions">
            <Dialog.Close className="control">Cancel</Dialog.Close>
            <form action={signOut}>
              <SignOutPending />
              <button className="nav-signout" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
