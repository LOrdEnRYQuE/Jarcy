import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Cart from "@/components/ui/Cart";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Toast from "@/components/ui/Toast";
import AnnouncementBar from "@/components/ui/AnnouncementBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jarcy.co"),
  title: {
    default: "JARCY | Lip Oil Collection",
    template: "%s | JARCY",
  },
  description:
    "Effortless luxury for your lips. The JARCY Lip Oil Collection — glass-like finish, deep botanical nourishment, four signature shades.",
  openGraph: {
    siteName: "JARCY",
    title: "JARCY | Lip Oil Collection",
    description: "Effortless luxury for your lips.",
    images: [{ url: "/assets/brand/jarcy-effortles-luxury.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JARCY | Lip Oil Collection",
    description: "Effortless luxury for your lips.",
    images: ["/assets/brand/jarcy-effortles-luxury.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <AnnouncementBar />
        <Navbar />
        {children}
        <Footer />
        <Cart />
        <Toast />
      </body>
    </html>
  );
}
