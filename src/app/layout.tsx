import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

export const metadata: Metadata = {
  title: "Democracy Dost | Indian Election Assistant",
  description:
    "An interactive assistant to help school students and first-time voters understand the Indian election process.",
  applicationName: "Democracy Dost",
  appleWebApp: {
    capable: true,
    title: "Democracy Dost",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#000080",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main" className="main-content container" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
