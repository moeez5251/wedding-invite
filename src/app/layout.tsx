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
    default: "Talha & Shaha | Royal Pakistani Wedding Invitation (Barat & Walima)",
    template: "%s | Talha & Shaha Wedding",
  },
  description:
    "Together with their families, Talha Ilyas & Shaha Hamid cordially invite you to celebrate their wedding. Barat: Saturday, 12th Dec 2026 (12:00 PM to 4:00 PM) | Walima: Sunday, 13th Dec 2026 (6:00 PM).",
  applicationName: "Talha & Shaha Wedding Invitation",
  keywords: [
    "Talha and Shaha Wedding",
    "Talha Ilyas",
    "Shaha Hamid",
    "Pakistani Wedding Invitation",
    "Barat and Walima",
    "Pearl Continental Lahore",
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
    siteName: "Talha & Shaha Wedding Invitation",
    title: "Talha & Shaha — Royal Pakistani Wedding Invitation (Barat & Walima)",
    description:
      "Together with their families, Talha Ilyas & Shaha Hamid cordially invite you to celebrate their wedding. Barat: Saturday, 12th Dec 2026 (12:00 PM to 4:00 PM) | Walima: Sunday, 13th Dec 2026 (6:00 PM).",
    images: [
      {
        url: "/images/og/og-main.jpg",
        width: 1200,
        height: 630,
        alt: "Talha & Shaha Royal Pakistani Wedding Invitation — Barat & Walima at Pearl Continental Hotel Lahore",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talha & Shaha — Royal Pakistani Wedding Invitation",
    description:
      "Together with their families, Talha Ilyas & Shaha Hamid cordially invite you to celebrate their wedding. Barat: Friday, 11th Dec 2026 | Walima: Sunday, 13th Dec 2026 at Pearl Continental Hotel Lahore.",
    images: [
      {
        url: "/images/og/og-main.jpg",
        alt: "Talha & Shaha Wedding Invitation",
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
