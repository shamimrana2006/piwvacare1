import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ShoppingBag } from "@/components/bag/ShoppingBag";
import { BagProvider } from "@/context/BagContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Piwva – Caring for Every Little Beginning",
  description: "Complete Baby Care & Parenting Community Platform. Shop quality baby products, join the parenting community, and access age-based baby care guides.",
  keywords: "baby care, parenting, baby products, parenting community, baby health",
  openGraph: {
    title: "Piwva – Caring for Every Little Beginning",
    description: "Complete Baby Care & Parenting Community Platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <BagProvider>
              <LoadingScreen />
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <ShoppingBag />
              <Toaster />
            </BagProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
