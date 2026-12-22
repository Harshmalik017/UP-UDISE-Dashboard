"use client";

import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { AppDialogPopup } from "./app-dialog";
import { LoadingIndicator } from "./loading-indicator";
import { NavLinks, useNavigate } from "./nav-links";

export function MobileNavigation() {
  const { pathname, navigating, navigate } = useNavigate();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  if (pathname === "/login") return null;
  return (
    <>
      {navigating && <LoadingIndicator label="Loading page..." />}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger ref={trigger} className="mobile-menu control">
          <Menu size={18} aria-hidden="true" /> Menu
        </Dialog.Trigger>
        <AppDialogPopup className="mobile-drawer" finalFocus={trigger}>
          <Dialog.Title className="text-panel-heading">
            Dashboard navigation
          </Dialog.Title>
          <Dialog.Close className="control dialog-close">
            <X size={18} aria-hidden="true" /> Close menu
          </Dialog.Close>
          <NavLinks
            pathname={pathname}
            onNavigate={(href) => {
              setOpen(false);
              navigate(href);
            }}
          />
        </AppDialogPopup>
      </Dialog.Root>
    </>
  );
}
