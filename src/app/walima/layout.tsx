import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Royal Walima Reception | Talha & Shaha",
  description:
    "Official royal wedding invitation for the Walima Reception of Talha Ilyas & Shaha Hamid on Sunday, 13th December 2026 at 8:00 PM in the Emerald Royale Marquee, Pearl Continental Hotel Lahore, Pakistan.",
  openGraph: {
    type: "website",
    title: "The Royal Walima Reception — Talha & Shaha",
    description:
      "Sunday, 13th December 2026 at 8:00 PM • Emerald Royale Marquee, Pearl Continental Hotel Lahore. Awaiting your gracious presence.",
    url: "/walima",
    images: [
      {
        url: "/images/og/og-walima.jpg",
        width: 1200,
        height: 630,
        alt: "The Royal Walima Reception — Talha & Shaha",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Royal Walima Reception — Talha & Shaha",
    description:
      "Sunday, 13th December 2026 at 8:00 PM • Emerald Royale Marquee, Pearl Continental Hotel Lahore. Awaiting your gracious presence.",
    images: ["/images/og/og-walima.jpg"],
  },
};

export default function WalimaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

