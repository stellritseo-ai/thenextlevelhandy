import React from "react";
import type { Metadata } from "next";
import siteData from "@/data/siteData.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatyWidget from "@/components/ChatyWidget";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;700&display=swap"
        />
      </head>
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
