import "./globals.css";
import type { Metadata } from "next";
import ClientResponsiveHelper from "@/components/ClientResponsiveHelper";
import PlanExpiryMarquee from "@/components/PlanExpiryMarquee";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "ZENELAIT ERP",
  description: "Construction ERP + AI Platform",
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <PlanExpiryMarquee />
          {children}
          <ClientResponsiveHelper />
        </LanguageProvider>
      </body>
    </html>
  );
}
