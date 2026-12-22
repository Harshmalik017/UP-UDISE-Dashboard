import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookOpen } from "lucide-react";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { AppNavigation } from "@/components/app-navigation";
import { HeaderSignOut } from "@/components/header-signout";
import { BoundaryNotices } from "@/components/boundary-notices";
import { LicencesDialog } from "@/components/licences-dialog";
import { ATTRIBUTION, DISCLAIMER } from "@/lib/catalogue";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "UP UDISE+ Education Dashboard",
  description:
    "Uttar Pradesh school education indicators from UDISE+ 2025-26, for demonstration and analysis.",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-canvas text-text-primary font-sans">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="app-header sticky top-0 z-20 flex h-18 shrink-0 items-center justify-between gap-4 border-b border-orange-200 bg-orange-50 px-4 shadow-sm lg:px-7">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={22} strokeWidth={2} />
            </span>
            <span>Education insights</span>
          </Link>
          <Suspense fallback={null}>
            <HeaderSignOut />
          </Suspense>
        </header>
        <div className="app-frame flex w-full flex-1 items-stretch gap-0">
          <Suspense fallback={null}>
            <AppNavigation />
          </Suspense>
          <div className="content-column min-w-0 flex-1 [&:not(:has(.login-panel))_.app-footer]:hidden">
            <main
              id="main-content"
              className="app-content mx-auto w-full max-w-[1728px] px-5 py-6 pb-12 [&:has(.equity-planning-page)]:max-w-none [&:has(.equity-planning-page)]:p-[0.6rem] [&:has(.login-panel)]:flex [&:has(.login-panel)]:flex-1 [&:has(.login-panel)]:px-5 [&:has(.login-panel)]:py-[0.6rem]"
              tabIndex={-1}
            >
              {children}
            </main>
            <footer className="app-footer">
              <p>
                {DISCLAIMER} Official portal:{" "}
                <a href="https://udiseplus.gov.in/">udiseplus.gov.in</a>.{" "}
                <LicencesDialog>
                  <BoundaryNotices />
                </LicencesDialog>
              </p>
              <p>
                {ATTRIBUTION}{" "}
                <a href="https://www.linkedin.com/in/harshmalik017">
                  Developer profile
                </a>
              </p>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
