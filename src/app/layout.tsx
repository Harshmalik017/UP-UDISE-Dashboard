import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Geist } from "next/font/google";
import { AppFooter } from "@/components/app-footer";
import { AppHeader } from "@/components/app-header";
import { AppNavigation } from "@/components/app-navigation";
import { AppShell } from "@/components/app-shell";
import { InactivitySignOut } from "@/components/inactivity-signout";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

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
      className={`h-full antialiased font-sans ${geist.variable}`}
    >
      <body className="app-body">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <AppShell>
          <Suspense fallback={null}>
            <AppNavigation />
            <InactivitySignOut />
          </Suspense>
          <div className="content-column">
            <Suspense fallback={<header className="app-header" />}>
              <AppHeader />
            </Suspense>
            <main id="main-content" className="app-content" tabIndex={-1}>
              {children}
            </main>
            <AppFooter />
          </div>
        </AppShell>
      </body>
    </html>
  );
}
