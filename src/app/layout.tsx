import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google";
import { GlobalNavbar } from "@/components/navigation/GlobalNavbar";
import { PageTransitionProvider } from "@/components/transitions/DiagonalSplitTransition";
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

export const metadata: Metadata = {
  title: "Ayesha & Muhammad | Royal Pakistani Wedding Invitation (Barat & Walima)",
  description: "Official royal wedding invitation for Ayesha Khan & Muhammad Ahmed. Celebrating Barat on Friday, 11 Dec 2026 and Walima on Sunday, 13 Dec 2026 at Pearl Continental Lahore.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Ayesha & Muhammad — Imperial Pakistani Wedding Suite",
    description: "Join us in celebrating the Barat & Walima of Ayesha Khan & Muhammad Ahmed in Lahore, Pakistan.",
    images: ["/favicon.ico"],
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
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans selection:bg-[#D6B56D]/30 selection:text-[#123D32]">
        <PageTransitionProvider>
          <GlobalNavbar />
          <main className="flex-1 w-full">{children}</main>
        </PageTransitionProvider>
      </body>
    </html>
  );
}
