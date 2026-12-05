import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { AppBreadcrumbs, AppNavigation } from "@/components/app-navigation";
import { ATTRIBUTION, DISCLAIMER } from "@/lib/catalogue";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "UP UDISE+ Education Dashboard",
  description:
    "Uttar Pradesh school education indicators from UDISE+ 2025-26, for demonstration and analysis.",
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
        <header className="app-header">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              UP
            </span>
            <span>
              Education insights<small>Uttar Pradesh · UDISE+</small>
            </span>
          </Link>
          <Suspense fallback={null}>
            <AppNavigation />
          </Suspense>
        </header>
        <div className="app-frame">
          <div className="content-column">
            <Suspense fallback={null}>
              <AppBreadcrumbs />
            </Suspense>
            <main id="main-content" className="app-content" tabIndex={-1}>
              {children}
            </main>
            <footer className="app-footer">
              <p>{DISCLAIMER}</p>
              <p>
                Official portal:{" "}
                <a href="https://udiseplus.gov.in/">udiseplus.gov.in</a>.
              </p>
              <p>
                <a href="/boundary-notices.txt">
                  Boundary attribution and licence notices
                </a>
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
