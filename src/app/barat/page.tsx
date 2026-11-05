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
  title: "The Barat — Ayesha Khan & Muhammad Ahmed | Royal Wedding Invitation",
  description: "Join us in celebrating the auspicious Barat of Ayesha Khan & Muhammad Ahmed on Friday, 11 December 2026 at Pearl Continental Hotel Lahore.",
};

export default function BaratPage() {
  const event = weddingConfig.events.barat;

  return (
    <div className="w-full min-h-screen bg-[#FFF8EB] text-[#1d1c16] flex flex-col font-sans">
      {/* SECTION 1: FULL-SCREEN BARAT HERO */}
      <EventHero eventKey="barat" event={event} />

      {/* SECTION 2: INVITATION MESSAGE */}
      <section className="w-full py-16 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto text-center">
        <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#701E32] block mb-2">
          Ceremonial Blessing
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#123D32] tracking-wide mb-4">
          WITH JOY IN OUR HEARTS
        </h2>
        <JaliDivider />
        <p className="font-cormorant italic text-xl sm:text-2xl text-[#745B1C] max-w-2xl mx-auto leading-relaxed mt-4">
          &ldquo;With the blessings of Allah Almighty and the love of our families, we invite you to join us as we celebrate the beautiful beginning of a new journey.&rdquo;
        </p>
        <p className="text-xs uppercase font-sans tracking-[0.2em] text-[#717975] mt-4">
          Tariq Khan Family &amp; Salman Ahmed Family
        </p>
      </section>

      {/* SECTION 3: WEDDING DETAILS CARDS */}
      <section id="details" className="w-full py-12 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#B89555] block mb-2">
            The Auspicious Schedule
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#123D32] tracking-wide">
            Barat Event Schedule &amp; Details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: The Couple */}
          <div className="relative bg-white rounded-2xl p-6 border border-[#D6B56D]/40 shadow-lg text-center">
            <CornerFiligree position="top-left" size={24} />
            <CornerFiligree position="top-right" size={24} />
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#701E32] block mb-2">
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
          <div className="relative bg-white rounded-2xl p-6 border border-[#D6B56D]/40 shadow-lg text-center">
            <CornerFiligree position="top-left" size={24} />
            <CornerFiligree position="top-right" size={24} />
            <div className="flex justify-center gap-2 text-[#701E32] mb-2">
              <Calendar className="w-5 h-5" />
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#701E32] block mb-1">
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
          <div className="relative bg-white rounded-2xl p-6 border border-[#D6B56D]/40 shadow-lg text-center">
            <CornerFiligree position="top-left" size={24} />
            <CornerFiligree position="top-right" size={24} />
            <div className="flex justify-center text-[#701E32] mb-2">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-[#701E32] block mb-1">
              Grand Venue
            </span>
            <h3 className="font-serif text-xl font-bold text-[#123D32]">
              {event.venue}
            </h3>
            <p className="text-xs font-semibold text-[#701E32] mt-1 font-sans">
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
          title="COUNTDOWN TO THE ROYAL BARAT"
          themeColor="#701E32"
        />
      </section>

      {/* SECTION 5: 2D VECTOR BRIDAL & GROOM SHOWCASE */}
      <CoupleShowcase eventKey="barat" />

      {/* SECTION 6: VENUE & GOOGLE MAPS */}
      <VenueSection eventKey="barat" event={event} />

      {/* SECTION 7: RSVP FORM */}
      <RSVPSection eventKey="barat" eventTitle="The Barat" />

      {/* SECTION 8: FINAL BARAT INVITATION & TRANSITION TO WALIMA */}
      <FinalClosingSection currentEvent="barat" />
    </div>
  );
}
