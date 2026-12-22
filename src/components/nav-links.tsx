"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { BarChart3, House, ListFilter } from "lucide-react";

const primaryLinks = [
  { href: "/district-wise-gaps", label: "District-wise Gaps", Icon: House },
  { href: "/indicator-wise", label: "Indicator-Wise", Icon: ListFilter },
  { href: "/udise-plus", label: "UDISE+", Icon: BarChart3 },
];

/** Client-side navigation that exposes a pending state for a loading indicator. */
export function useNavigate() {
  const pathname = usePathname();
  const router = useRouter();
  const [navigating, startNavigation] = useTransition();
  const navigate = (href: string) => {
    if (pathname !== href) startNavigation(() => router.push(href));
  };
  return { pathname, navigating, navigate };
}

export function NavLinks({
  pathname,
  compact = false,
  onNavigate,
}: {
  pathname: string;
  compact?: boolean;
  onNavigate: (href: string) => void;
}) {
  return (
    <nav aria-label="Main navigation" className="top-nav-links">
      {primaryLinks.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          title={compact ? label : undefined}
          className="nav-link"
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
            onNavigate(href);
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
      ))}
    </nav>
  );
}
