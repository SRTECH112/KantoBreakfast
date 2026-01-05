import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Kanto Freestyle Breakfast",
    default: "Kanto Freestyle Breakfast",
  },
  description: "24-hour casual dining restaurant in Mandaluyong City, Philippines. Serving gourmet breakfast favorites like Beef Tapa, Pancakes, and Champorado.",
  keywords: ["breakfast", "mandaluyong", "24 hours", "restaurant", "kanto freestyle", "gourmet breakfast", "comfort food"],
  authors: [{ name: "Kanto Freestyle Breakfast" }],
  creator: "Kanto Freestyle Breakfast",
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://kantobreakfast.com",
    title: "Kanto Freestyle Breakfast",
    description: "Gourmet breakfast dishes at affordable prices. Open 24/7 in Mandaluyong City.",
    siteName: "Kanto Freestyle Breakfast",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanto Freestyle Breakfast",
    description: "Gourmet breakfast dishes at affordable prices. Open 24/7 in Mandaluyong City.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          playfair.variable,
          "antialiased bg-background text-foreground flex flex-col min-h-screen"
        )}
      >
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
