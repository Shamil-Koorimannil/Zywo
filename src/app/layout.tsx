import type { Metadata, Viewport } from "next";
import { Changa, Roboto, Zain } from "next/font/google";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import "./globals.css";

const changa = Changa({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-changa", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-roboto", display: "swap" });
const zain = Zain({ subsets: ["latin"], weight: ["300", "700"], variable: "--font-zain", display: "swap" });

const description = "Zywo is a strategy-first advertising agency in Kerala. Brand identity, campaigns, film and websites for brands across India and the GCC.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zywo.in"),
  title: { default: "Zywo | Every impression matters", template: "%s | Zywo" },
  description,
  openGraph: { title: "Zywo | Every impression matters", description, type: "website", siteName: "Zywo" },
};
export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${changa.variable} ${roboto.variable} ${zain.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="btn btn-primary fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Nav />
        {children}
        <Motion />
      </body>
    </html>
  );
}
