import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google";
import { GlobalNavbar } from "@/components/navigation/GlobalNavbar";
import { PageTransitionProvider } from "@/components/transitions/DiagonalSplitTransition";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://wedding-invitation-talha-shaha.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Talha & Shaha | Royal Walima Reception Invitation",
    template: "%s | Talha & Shaha Wedding",
  },
  description:
    "Official royal wedding invitation for the Walima Reception of Talha Ilyas & Shaha Hamid on Sunday, 13th December 2026 at 8:00 PM in the Emerald Royale Marquee, Pearl Continental Hotel Lahore, Pakistan. Awaiting your gracious presence.",
  applicationName: "Talha & Shaha Walima Invitation",
  keywords: [
    "Talha and Shaha Walima",
    "Talha Ilyas",
    "Shaha Hamid",
    "Walima Reception Invitation",
    "Pearl Continental Lahore",
    "Emerald Royale Marquee",
    "Royal Wedding",
  ],
  authors: [{ name: "Talha Ilyas & Shaha Hamid" }],
  creator: "Talha Ilyas",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Talha & Shaha Walima Invitation",
    title: "Talha & Shaha — Royal Walima Reception Invitation",
    description:
      "Together with their families, Talha Ilyas & Shaha Hamid cordially invite you to celebrate their Royal Walima Reception on Sunday, 13th December 2026 at 8:00 PM at Pearl Continental Hotel Lahore, Pakistan. Awaiting your gracious presence.",
    images: [
      {
        url: "/images/og/og-walima.jpg",
        width: 1200,
        height: 630,
        alt: "Talha & Shaha Royal Walima Reception Invitation — Pearl Continental Hotel Lahore",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talha & Shaha — Royal Walima Reception Invitation",
    description:
      "Sunday, 13th December 2026 at 8:00 PM • Emerald Royale Marquee, Pearl Continental Hotel Lahore. Awaiting your gracious presence.",
    images: [
      {
        url: "/images/og/og-walima.jpg",
        alt: "Talha & Shaha Walima Reception Invitation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans selection:bg-[#D6B56D]/30 selection:text-[#123D32]">
        <SmoothScrollProvider>
          <PageTransitionProvider>
            <GlobalNavbar />
            <main className="flex-1 w-full">{children}</main>
          </PageTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
