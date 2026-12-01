import React from "react";
import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import siteData from "@/data/siteData.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatyWidget from "@/components/ChatyWidget";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thenextlevelhandymanllc.com"),
  title: siteData.pages.home.seoTitle,
  description: siteData.pages.home.seoDescription,
  icons: {
    icon: siteData.favicon,
    apple: siteData.favicon,
  },
  openGraph: {
    title: siteData.pages.home.seoTitle,
    description: siteData.pages.home.seoDescription,
    siteName: siteData.siteName,
    images: [{ url: siteData.pages.home.ogImage }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <body className="nlh-site-body">
        <Header />
        <main id="content" className="site-main">
          {children}
        </main>
        <Footer />
        <ChatyWidget />
      </body>
    </html>
  );
}
