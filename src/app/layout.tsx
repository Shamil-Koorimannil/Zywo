import type { Metadata } from "next";
import SiteMotion from "@/components/SiteMotion";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zywo — Strategy-First Advertising Agency | Every Impression Matters",
  description:
    "Zywo is a strategy-first advertising agency. We use data to build defensible strategies and execute those strategies across high-impact commercial creative, performance media, and scalable digital platforms.",
  keywords: [
    "Zywo",
    "Strategy-First Advertising Agency",
    "Advertising Agency",
    "Data-Driven Strategy",
    "Commercial Video Production",
    "Performance Marketing",
    "Paid Media",
    "Branding",
    "Web Development",
    "Every Impression Matters",
    "Kerala",
    "Perintalmanna",
  ],
  authors: [{ name: "Zywo" }],
  openGraph: {
    title: "Zywo — Every Impression Matters",
    description: "In design, the first impression is the entire narrative.",
    type: "website",
    siteName: "Zywo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" type="image/svg+xml" href="/images/zywo-favicon.svg" />
      </head>
      <body className="bg-zywo-white text-zywo-navy antialiased selection:bg-zywo-powder selection:text-zywo-navy">
        {children}
        <SiteMotion />
      </body>
    </html>
  );
}
