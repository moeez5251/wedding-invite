export interface EventDetails {
  title: string;
  subTitle: string;
  tagline: string;
  date: string; // ISO format or display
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
  theme: {
    primary: string;
    primaryContainer: string;
    accent: string;
    gold: string;
    surface: string;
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
    father: string;
    mother: string;
  };
  groom: {
    name: string;
    fullName: string;
    parents: string;
    father: string;
    mother: string;
  };
  rsvpPhone: string;
  rsvpWhatsApp: string;
  rsvpEmail: string;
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
    father: "Tariq Khan",
    mother: "Mrs. Tariq Khan",
  },
  groom: {
    name: "Muhammad",
    fullName: "Muhammad Ahmed",
    parents: "Mr. & Mrs. Salman Ahmed",
    father: "Salman Ahmed",
    mother: "Mrs. Salman Ahmed",
  },
  rsvpPhone: "+92 300 1234567",
  rsvpWhatsApp: "+923001234567",
  rsvpEmail: "celebration@ayesha-ahmed.com",
  events: {
    barat: {
      title: "The Barat",
      subTitle: "Royal Barat Procession & Rukhsati",
      tagline: "Two hearts, one blessed journey. We request the honor of your presence to celebrate the beginning of forever.",
      date: "2026-12-11T19:00:00+05:00",
      dateDisplay: "Friday, 11 December 2026",
      hijriDate: "2nd Jumada al-Thani 1448 AH",
      time: "19:00",
      timeDisplay: "7:00 PM PST",
      day: "Friday",
      venue: "Pearl Continental Hotel",
      hall: "Grand Crystal Ballroom",
      address: "Mall Road, Lahore",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "https://maps.google.com/?q=Pearl+Continental+Hotel+Mall+Road+Lahore",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Pearl+Continental+Hotel+Mall+Road+Lahore",
      dressCode: "Traditional Royal Pakistani Formal (Deep Crimson, Maroons & Antique Gold)",
      theme: {
        primary: "#701E32", // Jamawar Burgundy
        primaryContainer: "#490017",
        accent: "#EBD4D1",
        gold: "#D6B56D",
        surface: "#FFF8EB",
      },
    },
    walima: {
      title: "The Walima",
      subTitle: "An Evening of Love & Reception",
      tagline: "With hearts full of gratitude and happiness, we invite you to join us in celebrating this joyous occasion and sharing your prayers.",
      date: "2026-12-13T19:30:00+05:00",
      dateDisplay: "Sunday, 13 December 2026",
      hijriDate: "4th Jumada al-Thani 1448 AH",
      time: "19:30",
      timeDisplay: "7:30 PM PST",
      day: "Sunday",
      venue: "Pearl Continental Hotel",
      hall: "Emerald Royale Marquee",
      address: "Mall Road, Lahore",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "https://maps.google.com/?q=Pearl+Continental+Hotel+Mall+Road+Lahore",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Pearl+Continental+Hotel+Mall+Road+Lahore",
      dressCode: "Imperial Evening Formal (Imperial Emerald, Ivory & Champagne)",
      theme: {
        primary: "#123D32", // Imperial Emerald
        primaryContainer: "#00261E",
        accent: "#C2DED4",
        gold: "#D6B56D",
        surface: "#FAF5EB",
      },
    },
  },
};

