"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  Menu,
  X,
  House,
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  BookOpen,
} from "lucide-react";
import districtRegistry from "@/data/generated/district-registry.json";

const primaryLinks = [
  { href: "/", label: "Home", Icon: House, section: null },
  {
    href: "/?view=indicators#indicators",
    label: "Indicators",
    Icon: BookOpen,
    section: "indicators",
  },
  {
    href: "/?view=comparison#comparison",
    label: "Compare districts",
    Icon: ArrowLeftRight,
    section: "comparison",
  },
];

export function AppBreadcrumbs() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  const district = districtRegistry.districts.find(
    (entry) => pathname === `/districts/${entry.district_id}`,
  );
  const label = district?.canonical_label ?? "Page not found";
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <Link href="/" className="control" aria-label="Back to Home">
        <ArrowLeft size={16} aria-hidden="true" /> Back
      </Link>
      <span className="breadcrumb-pill">
        <Link href="/">Uttar Pradesh</Link>
        <ArrowRight size={14} aria-hidden="true" />
        <span aria-current="page">{label}</span>
      </span>
    </nav>
  );
}

export function AppNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = (
    <nav aria-label="Main navigation" className="top-nav-links">
      {primaryLinks.map(({ href, label, Icon, section }) => {
        const isCurrent = pathname === "/" && section === null;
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
