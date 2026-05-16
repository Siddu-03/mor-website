import type { Metadata } from "next";
import "./globals.css";
import CRTOverlay from "@/components/effects/CRTOverlay";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteTicker from "@/components/layout/SiteTicker";
import SiteFooter from "@/components/layout/SiteFooter";
import ArchiveBreadcrumb from "@/components/layout/ArchiveBreadcrumb";

export const metadata: Metadata = {
  title: "Ministry of Occult Research — Classified Archive",
  description: "Documenting occult, anomalous, and unexplained incidents across India since 1978. Unauthorized access detected.",
  robots: "noindex, nofollow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="page-flicker">
        <CRTOverlay />
        <SiteHeader />
        <SiteTicker />
        <ArchiveBreadcrumb />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
