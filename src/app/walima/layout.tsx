import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Talha & Shaha — Royal Walima Reception Invitation",
  description:
    "Official royal wedding invitation for the Walima Reception of Talha Ilyas & Shaha Hamid on Sunday, 13th December 2026 at 8:00 PM in the Emerald Royale Marquee, Pearl Continental Hotel Lahore, Pakistan. Awaiting your gracious presence.",
  openGraph: {
    type: "website",
    title: "Talha & Shaha — Royal Walima Reception Invitation",
    description:
      "Together with their families, Talha Ilyas & Shaha Hamid cordially invite you to celebrate their Royal Walima Reception on Sunday, 13th December 2026 at 8:00 PM at Pearl Continental Hotel Lahore, Pakistan. Awaiting your gracious presence.",
    url: "/walima",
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

export default function WalimaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
