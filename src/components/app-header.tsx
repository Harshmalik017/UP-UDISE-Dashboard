"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, CircleUserRound, LogOut, PanelLeft } from "lucide-react";
import { signOut } from "@/app/login/actions";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { primaryLinks } from "./nav-links";
import { SignOutPending } from "./signout-pending";

export function AppHeader() {
  const pathname = usePathname();
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  const hydrated = useHydrated();
  const [confirmingSignOut, setConfirmingSignOut] = useState(false);

  if (pathname === "/login") {
    return (
      <header className="app-header">
        <Link href="/" className="brand text-text-primary">
          <span className="brand-mark" aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <span>Education insights</span>
        </Link>
      </header>
    );
  }

  const title =
    primaryLinks.find(({ href }) => href === pathname)?.label ??
    (pathname === "/licences" ? "Licences and notices" : "Education insights");

  return (
    <header className="app-header">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          aria-label="Menu"
          aria-expanded={hydrated ? (isMobile ? openMobile : open) : undefined}
          onClick={toggleSidebar}
        >
          <PanelLeft aria-hidden="true" />
        </Button>
        <p className="m-0 truncate text-base font-semibold">{title}</p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Account menu" />
          }
        >
          <CircleUserRound className="size-6" aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setConfirmingSignOut(true)}
          >
            <LogOut aria-hidden="true" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={confirmingSignOut} onOpenChange={setConfirmingSignOut}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="m-0">Sign out?</AlertDialogTitle>
            <AlertDialogDescription>
              You will need to sign in again to access the dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <form action={signOut} className="contents">
              <SignOutPending />
              <Button type="submit" variant="destructive">
                <LogOut aria-hidden="true" />
                Sign out
              </Button>
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}
