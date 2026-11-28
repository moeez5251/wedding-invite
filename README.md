# Royal Pakistani Wedding Invitation (Walima)

An interactive, luxury digital wedding invitation template built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Motion**, and **Lenis** smooth scrolling.

## Key Features

- **Royal Lock Gate (`/`):** Interactive sealed invitation experience that unlocks into the full celebration showcase.
- **Dedicated Walima Page (`/walima`):** Complete event details, Mughal-inspired ornaments, and royal emerald/champagne theming.
- **Live Wedding Countdown:** Real-time countdown timer to the ceremony.
- **Venue & Directions:** Configurable venue details with direct Google Maps links.
- **Reception & Inquiries:** Configurable guest assistance section with quick-access Call and WhatsApp actions.
- **RSVP & Celebration Effects:** Interactive RSVP section with `canvas-confetti` celebrations.
- **Smooth Scrolling:** Powered by `lenis` (`ReactLenis`) with exponential momentum easing and diagonal split page transitions.

## Tech Stack

- **Framework:** [Next.js 16.4.5](https://nextjs.org) (App Router + Turbopack)
- **UI Library:** React 19.3.0 & TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations & Smooth Scroll:** `motion`, `lenis`, `canvas-confetti`
- **Icons & Utilities:** `lucide-react`, `html2canvas`

## Project Structure

```text
src/
├── app/
│   ├── walima/                # Dedicated Walima event route
│   ├── globals.css            # Theme tokens, typography, and Lenis CSS rules
│   ├── layout.tsx             # Root layout, Google Fonts, OG metadata, SmoothScrollProvider
│   └── page.tsx               # Home page with Royal Lock Gate & sections
├── components/
│   ├── countdown/             # WeddingCountdown
│   ├── decorations/           # MughalOrnaments, RoyalCardElements
│   ├── hero/                  # EventHero, RoyalLockGate
│   ├── navigation/            # GlobalNavbar
│   ├── providers/             # SmoothScrollProvider (Lenis)
│   ├── rsvp/                  # RSVPSection
│   ├── transitions/           # DiagonalSplitTransition
│   ├── venue/                 # VenueSection
│   └── wedding/               # CoupleShowcase, ReceptionSection, FinalClosingSection
└── config/
    └── wedding.ts             # Centralized event, venue, and contact configuration
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**

   ```bash
   npm run build
   npm run start
   ```

4. **Lint the codebase:**

   ```bash
   npm run lint
   ```

## Configuration

All event dates, venue details, reception contacts, and theme colors are centralized in [`src/config/wedding.ts`](src/config/wedding.ts). Open Graph images are served from `public/images/og/`.

> **Branches:** The `master` branch contains the multi-event invitation (`/`, `/barat`, `/walima`), while this `walima` branch is tailored specifically for the Walima reception.
