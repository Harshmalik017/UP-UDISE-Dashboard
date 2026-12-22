import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookOpen } from "lucide-react";
import "./globals.css";
import { Geist } from "next/font/google";
import { AppNavigation } from "@/components/app-navigation";
import { HeaderSignOut } from "@/components/header-signout";
import { InactivitySignOut } from "@/components/inactivity-signout";
import { MobileNavigation } from "@/components/mobile-navigation";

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
        <header className="app-header">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={22} strokeWidth={2} />
            </span>
            <span>Education insights</span>
          </Link>
          <div className="app-header-actions">
            <Suspense fallback={null}>
              <MobileNavigation />
              <HeaderSignOut />
            </Suspense>
          </div>
        </header>
        <div className="app-frame">
          <Suspense fallback={null}>
            <AppNavigation />
            <InactivitySignOut />
          </Suspense>
          <div className="content-column">
            <main id="main-content" className="app-content" tabIndex={-1}>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
