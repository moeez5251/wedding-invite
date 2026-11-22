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
  hall?: string;
  address: string;
  city: string;
  country: string;
  mapUrl: string;
  directionsUrl: string;
  dressCode?: string;
  iconType: "horse" | "cloche";
  theme: {
    primary: string; 
    secondary: string; 
    cardBg: string; 
    border: string; 
  };
}

export interface ReceptionContact {
  name: string;
  phone: string;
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
  reception?: {
    title: string;
    subtitle?: string;
    contacts: ReceptionContact[];
  };
  events: {
    barat: EventDetails;
    walima: EventDetails;
  };
}

export const weddingConfig: WeddingConfig = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahTranslation: "In the name of Allah, the Most Gracious, the Most Merciful",
  monogram: "T & S",
  bride: {
    name: "Shaha",
    fullName: "Shaha Hamid",
    parents: "Mr. & Mrs. Hamid",
  },
  groom: {
    name: "Talha",
    fullName: "Talha Ilyas",
    parents: "Mr. & Mrs. Ilyas",
  },
  venueTitle: "Venue",
  venueName: "Aljannat palace event complex",
  venueAddress: "Lahore - Kasur Road",
  awaitingPresenceText: "Awaiting your gracious presence",
  reception: {
    title: "Reception & Inquiries",
    subtitle: "Warmly awaiting to welcome you. For any assistance or directions, please contact:",
    contacts: [
      {
        name: "Mr Taha Ilyas",
        phone: "+92 310 0044766",
      },
      {
        name: "Mr Maaz",
        phone: "+92 300 3331946",
      },
    ],
  },
  events: {
    barat: {
      title: "Barat",
      subTitle: "Royal Barat Procession & Rukhsati",
      tagline: "Your presence will make our happiness complete",
      date: "2026-12-12T11:00:00+05:00",
      dateDisplay: "Saturday, 12th December 2026",
      hijriDate: "3rd Jumada al-Thani 1448 AH",
      time: "11:00",
      timeDisplay: "11:00 AM",
      day: "Saturday",
      venue: "",
      hall: "",
      address: "",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "",
      directionsUrl: "",
      dressCode: "",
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
      time: "18:00",
      timeDisplay: "at 6:00 PM",
      day: "Sunday",
      venue: "Aljannat palace event complex",
      hall: "",
      address: "Lahore - Kasur Road",
      city: "Lahore",
      country: "Pakistan",
      mapUrl: "https://www.google.com/maps/place/Aljannat+palace+event+complex/@31.4713774,74.1664686,11z/data=!4m6!3m5!1s0x3919a90038b9b441:0xc282bdf849f77c8b!8m2!3d31.3278936!4d74.3863158!16s%2Fg%2F11nvfsvnnf?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D",
      directionsUrl: "https://maps.app.goo.gl/u5ULTCgnoTP6EJz67",
      dressCode: "Imperial Evening Formal (Deep Emerald & Champagne)",
      iconType: "cloche",
      theme: {
        primary: "#06231b", 
        secondary: "#D6B56D",
        cardBg: "rgba(4, 25, 20, 0.88)",
        border: "#C59B4E",
      },
    },
  },
};
