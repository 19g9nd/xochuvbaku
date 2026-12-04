import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteNavigation } from "./components/SiteNavigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", 'cyrillic'],
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-playfair',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", 'cyrillic'],
});


export const metadata: Metadata = {
  title: "Baku Walks with Raccoon",
  description: "Handcrafted walking tours and cultural experiences in Baku, Azerbaijan.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",  // ← это важно для env(safe-area-inset-*)
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-24">
        {children}
        <SiteNavigation />
        <Analytics />
      </body>
    </html>
  );
}
