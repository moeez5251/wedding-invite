import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Royal Barat Ceremony | Talha & Shaha",
  description:
    "Official royal wedding invitation for the Barat Ceremony & Rukhsati of Talha Ilyas & Shaha Hamid on Friday, 11th December 2026 at 7:00 PM in the Grand Crystal Ballroom, Pearl Continental Hotel Lahore, Pakistan.",
  openGraph: {
    type: "website",
    title: "The Royal Barat Ceremony — Talha & Shaha",
    description:
      "Friday, 11th December 2026 at 7:00 PM • Grand Crystal Ballroom, Pearl Continental Hotel Lahore. Awaiting your gracious presence.",
    url: "/barat",
    images: [
      {
        url: "/images/og/og-barat.jpg",
        width: 1200,
        height: 630,
        alt: "The Royal Barat Ceremony & Rukhsati — Talha & Shaha",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Royal Barat Ceremony — Talha & Shaha",
    description:
      "Friday, 11th December 2026 at 7:00 PM • Grand Crystal Ballroom, Pearl Continental Hotel Lahore. Awaiting your gracious presence.",
    images: ["/images/og/og-barat.jpg"],
  },
};

export default function BaratLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

