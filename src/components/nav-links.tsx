"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import {
  ChartColumnBig,
  IndianRupee,
  ListFilter,
  MapPinned,
} from "lucide-react";

export const primaryLinks = [
  {
    href: "/district-wise-gaps",
    label: "District-wise Gaps",
    Icon: MapPinned,
  },
  { href: "/district-ranking", label: "District Ranking", Icon: ListFilter },
  { href: "/finance", label: "Finance", Icon: IndianRupee },
  { href: "/udise-plus", label: "UDISE+", Icon: ChartColumnBig },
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
