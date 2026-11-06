export interface EventDetails {
  title: string;
  subTitle: string;
  tagline: string;
  date: string;
  dateDisplay: string;
  hijriDate: string;
  time: string;
  timeDisplay: string;
  day: string;
  venue: string;
  hall: string;
  address: string;
  city: string;
  country: string;
  mapUrl: string;
  directionsUrl: string;
  dressCode: string;
  iconType: "horse" | "cloche";
  theme: {
    primary: string; 
    secondary: string; 
    cardBg: string; 
    border: string; 
  };
}

export interface WeddingConfig {
  bismillah: string;
  bismillahTranslation: string;
  monogram: string;
  bride: {
    name: string;
    fullName: string;
    parents: string;
  };
  groom: {
    name: string;
    fullName: string;
    parents: string;
  };
  venueTitle: string;
  venueName: string;
  venueAddress: string;
  awaitingPresenceText: string;
  events: {
    barat: EventDetails;
    walima: EventDetails;
  };
}

export const weddingConfig: WeddingConfig = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahTranslation: "In the name of Allah, the Most Gracious, the Most Merciful",
  monogram: "A & M",
  bride: {
    name: "Ayesha",
    fullName: "Ayesha Khan",
    parents: "Mr. & Mrs. Tariq Khan",
  },
  groom: {
    name: "Muhammad",
    fullName: "Muhammad Ahmed",
    parents: "Mr. & Mrs. Salman Ahmed",
  },
  venueTitle: "Venue",
  venueName: "Pearl Continental Hotel",
  venueAddress: "Mall Road, Lahore, Pakistan",
  awaitingPresenceText: "Awaiting your gracious presence",
  events: {
    barat: {
      title: "Barat",
      subTitle: "Royal Barat Procession & Rukhsati",
      tagline: "Your presence will make our happiness complete",
      date: "2026-12-11T19:00:00+05:00",
      dateDisplay: "Friday, 11th December 2026",
      hijriDate: "2nd Jumada al-Thani 1448 AH",
      time: "19:00",
      timeDisplay: "at 7:00 PM",
      day: "Friday",
      venue: "Pearl Continental Hotel",
      hall: "Grand Crystal Ballroom",
      address: "Mall Road",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "https://maps.google.com/?q=Pearl+Continental+Hotel+Mall+Road+Lahore",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Pearl+Continental+Hotel+Mall+Road+Lahore",
      dressCode: "Traditional Royal Formal (Deep Crimson & Antique Gold)",
      iconType: "horse",
      theme: {
        primary: "#420c18", // Deep royal burgundy
        secondary: "#D6B56D",
        cardBg: "rgba(35, 6, 13, 0.88)",
        border: "#C59B4E",
      },
    },
    walima: {
      title: "Walima",
      subTitle: "An Evening of Love & Royal Reception",
      tagline: "Your presence will make our happiness complete",
      date: "2026-12-13T20:00:00+05:00",
      dateDisplay: "Sunday, 13th December 2026",
      hijriDate: "4th Jumada al-Thani 1448 AH",
      time: "20:00",
      timeDisplay: "at 8:00 PM",
      day: "Sunday",
      venue: "Pearl Continental Hotel",
      hall: "Emerald Royale Marquee",
      address: "Mall Road",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "https://maps.google.com/?q=Pearl+Continental+Hotel+Mall+Road+Lahore",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Pearl+Continental+Hotel+Mall+Road+Lahore",
      dressCode: "Imperial Evening Formal (Deep Emerald & Champagne)",
      iconType: "cloche",
      theme: {
        primary: "#06231b", // Deep royal emerald
        secondary: "#D6B56D",
        cardBg: "rgba(4, 25, 20, 0.88)",
        border: "#C59B4E",
      },
    },
  },
};
