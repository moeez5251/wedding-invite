import { Metadata } from "next";
import { weddingConfig } from "@/config/wedding";
import { EventHero } from "@/components/hero/EventHero";
import { WeddingCountdown } from "@/components/countdown/WeddingCountdown";
import { CoupleShowcase } from "@/components/wedding/CoupleShowcase";
import { VenueSection } from "@/components/venue/VenueSection";
import { RSVPSection } from "@/components/rsvp/RSVPSection";
import { FinalClosingSection } from "@/components/wedding/FinalClosingSection";
import { JaliDivider, CornerFiligree } from "@/components/decorations/MughalOrnaments";
import { Calendar, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "The Walima — Ayesha Khan & Muhammad Ahmed | Royal Wedding Reception",
  description: "Cordially inviting you to the Walima reception of Ayesha Khan & Muhammad Ahmed on Sunday, 13 December 2026 at Pearl Continental Hotel Lahore.",
};

export default function WalimaPage() {
  const event = weddingConfig.events.walima;

  return (
    <div className="w-full min-h-screen bg-[#FAF5EB] text-[#1d1c16] flex flex-col font-sans">
      {/* SECTION 1: FULL-SCREEN WALIMA HERO (EMERALD & CHAMPAGNE) */}
      <EventHero eventKey="walima" event={event} />

      {/* SECTION 2: INVITATION MESSAGE */}
      <section className="w-full py-16 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto text-center">
        <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#123D32] block mb-2">
          An Auspicious Gathering
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#123D32] tracking-wide mb-4">
          AN EVENING OF LOVE &amp; CELEBRATION
        </h2>
        <JaliDivider color="#123D32" />
        <p className="font-cormorant italic text-xl sm:text-2xl text-[#745B1C] max-w-2xl mx-auto leading-relaxed mt-4">
          &ldquo;With hearts full of gratitude and happiness, we invite you to join us in celebrating this beautiful occasion and sharing your blessings with us.&rdquo;
        </p>
        <p className="text-xs uppercase font-sans tracking-[0.2em] text-[#717975] mt-4">
          Muhammad Ahmed &amp; Family
        </p>
      </section>

      {/* SECTION 3: WEDDING DETAILS CARDS */}
      <section id="details" className="w-full py-12 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#B89555] block mb-2">
            The Reception Schedule
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#123D32] tracking-wide">
            Walima Details &amp; Itinerary
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: The Couple */}
          <div className="relative bg-white rounded-2xl p-6 border border-[#123D32]/30 shadow-lg text-center">
            <CornerFiligree position="top-left" color="#123D32" size={24} />
            <CornerFiligree position="top-right" color="#123D32" size={24} />
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#123D32] block mb-2">
              The Couple
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#123D32] mb-1">
              Ayesha &amp; Muhammad
            </h3>
            <p className="text-xs text-[#717975] font-sans">
              Bride: {weddingConfig.bride.fullName}
            </p>
            <p className="text-xs text-[#717975] font-sans">
              Groom: {weddingConfig.groom.fullName}
            </p>
          </div>

          {/* Card 2: Date & Time */}
          <div className="relative bg-white rounded-2xl p-6 border border-[#123D32]/30 shadow-lg text-center">
            <CornerFiligree position="top-left" color="#123D32" size={24} />
            <CornerFiligree position="top-right" color="#123D32" size={24} />
            <div className="flex justify-center gap-2 text-[#123D32] mb-2">
              <Calendar className="w-5 h-5" />
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#123D32] block mb-1">
              Auspicious Date
            </span>
            <h3 className="font-serif text-xl font-bold text-[#123D32]">
              {event.dateDisplay}
            </h3>
            <p className="text-sm font-semibold text-[#745B1C] mt-1 font-sans">
              {event.timeDisplay}
            </p>
            <p className="text-[11px] text-[#717975] mt-1 font-sans">{event.hijriDate}</p>
          </div>

          {/* Card 3: Venue */}
          <div className="relative bg-white rounded-2xl p-6 border border-[#123D32]/30 shadow-lg text-center">
            <CornerFiligree position="top-left" color="#123D32" size={24} />
            <CornerFiligree position="top-right" color="#123D32" size={24} />
            <div className="flex justify-center text-[#123D32] mb-2">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#123D32] block mb-1">
              Grand Venue
            </span>
            <h3 className="font-serif text-xl font-bold text-[#123D32]">
              {event.venue}
            </h3>
            <p className="text-xs font-semibold text-[#123D32] mt-1 font-sans">
              {event.hall}
            </p>
            <p className="text-[11px] text-[#717975] mt-1 font-sans">
              {event.address}, {event.city}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: REAL-TIME COUNTDOWN */}
      <section className="w-full px-4 sm:px-6 md:px-8">
        <WeddingCountdown
          targetDate={event.date}
          title="COUNTDOWN TO THE WALIMA RECEPTION"
          themeColor="#123D32"
        />
      </section>

      {/* SECTION 5: 2D VECTOR BRIDAL & GROOM SHOWCASE */}
      <CoupleShowcase eventKey="walima" />

      {/* SECTION 6: VENUE & GOOGLE MAPS */}
      <VenueSection eventKey="walima" event={event} />

      {/* SECTION 7: RSVP FORM */}
      <RSVPSection eventKey="walima" eventTitle="The Walima" />

      {/* SECTION 8: FINAL WALIMA INVITATION & TRANSITION TO BARAT */}
      <FinalClosingSection currentEvent="walima" />
    </div>
  );
}
