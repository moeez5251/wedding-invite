# Talha & Shaha — Royal Pakistani Wedding Invitation (Barat & Walima)

An interactive, luxury digital wedding invitation built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Motion**, and **Lenis** smooth scrolling for the wedding celebrations of **Talha Ilyas & Shaha Hamid**.

## Events Overview

- **Barat:** Saturday, 12th December 2026 — *Royal Barat Procession & Rukhsati* (12:00 PM to 4:00 PM)
- **Walima:** Sunday, 13th December 2026 (4th Jumada al-Thani 1448 AH) at **6:00 PM** — *An Evening of Love & Royal Reception*
  - **Venue:** Aljannat palace event complex, Lahore - Kasur Road, Lahore, Pakistan
- **Reception & Inquiries:**
  - **Mr Taha Ilyas:** `+92 310 0044766`
  - **Mr Maaz:** `+92 300 3331946`

## Key Features

- **Royal Lock Gate (`/`):** Interactive sealed invitation experience that unlocks into the couple showcase, countdown, venue, reception contacts, and event cards.
- **Dedicated Event Pages (`/barat` & `/walima`):** Individual event pages with custom layouts, Mughal-inspired ornaments, and event-specific Open Graph metadata.
- **Live Wedding Countdown:** Real-time countdown timer to the celebrations.
- **Venue & Directions:** Venue details with direct Google Maps links for the Walima reception.
- **Reception & Inquiries:** Quick-access Call and WhatsApp actions for guest assistance.
- **RSVP & Celebration Effects:** Interactive RSVP section with `canvas-confetti` celebrations.
- **Buttery Smooth Scrolling:** Powered by `lenis` (`ReactLenis`) with exponential momentum easing and diagonal split page transitions.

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
│   ├── barat/                 # Dedicated Barat event route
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
│   └── wedding/               # CoupleShowcase, RoyalInvitationCard, ReceptionSection, FinalClosingSection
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

All event dates, venue details, reception contacts, and theme colors are centralized in [`src/config/wedding.ts`](src/config/wedding.ts). Open Graph images (`og-main.jpg`, `og-barat.jpg`, `og-walima.jpg`) are served from `public/images/og/`.

> **Branches:** `master` includes the full multi-event invitation (`/`, `/barat`, `/walima`), while the `walima` branch is a dedicated Walima-only build.
