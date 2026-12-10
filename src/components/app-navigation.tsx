"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  Menu,
  X,
  House,
  ArrowLeftRight,
  BookOpen,
  MapPinned,
} from "lucide-react";

const primaryLinks = [
  { href: "/", label: "Home", Icon: House, matchPrefix: null },
  {
    href: "/analytics/school-profile",
    label: "Indicators",
    Icon: BookOpen,
    matchPrefix: "/analytics/",
  },
  {
    href: "/comparison",
    label: "Compare districts",
    Icon: ArrowLeftRight,
    matchPrefix: "/comparison",
  },
  {
    href: "/equity-planning",
    label: "Equity planning",
    Icon: MapPinned,
    matchPrefix: null,
  },
];

export function AppNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = (
    <nav aria-label="Main navigation" className="top-nav-links">
      {primaryLinks.map(({ href, label, Icon, matchPrefix }) => {
        const isCurrent = matchPrefix
          ? pathname.startsWith(matchPrefix)
          : pathname === href;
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
  return (
    <>
      <div className="desktop-nav">{links}</div>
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
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
