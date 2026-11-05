"use client";

import Image from "next/image";
import Link from "next/link";
import { weddingConfig, EventDetails } from "@/config/wedding";
import { MughalArchFrame, CornerFiligree, JaliDivider, FloatingPetals } from "@/components/decorations/MughalOrnaments";
import { ChevronDown, Calendar, MapPin } from "lucide-react";

interface EventHeroProps {
  eventKey: "barat" | "walima";
  event: EventDetails;
}

export function EventHero({ eventKey, event }: EventHeroProps) {
  const isBarat = eventKey === "barat";
  const coupleVector = isBarat
    ? "/images/couple/couple-barat.jpg"
    : "/images/couple/couple-walima.jpg";

  const themeGradient = isBarat
    ? "from-[#490017] via-[#701E32] to-[#123D32]"
    : "from-[#00261E] via-[#123D32] to-[#0A1F19]";

  return (
    <section className={`relative w-full flex flex-col items-center justify-center pt-16 pb-6 md:pt-24 md:pb-14 px-3 sm:px-6 md:px-8 bg-gradient-to-b ${themeGradient} text-[#FFF8EB] overflow-hidden`}>
      {/* Gentle Floating Petals Animation */}
      <FloatingPetals count={8} />

      {/* Ambient Gilded Glow Backdrops */}
      <div className="absolute top-6 left-1/4 w-32 sm:w-80 h-32 sm:h-80 rounded-full bg-[#D6B56D]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-6 right-1/4 w-32 sm:w-80 h-32 sm:h-80 rounded-full bg-[#D6B56D]/10 blur-3xl pointer-events-none" />

      {/* Main Mughal Stationery Invitation Card Container */}
      <div className="relative z-10 max-w-3xl w-full mx-auto">
        <MughalArchFrame borderColor="#D6B56D">
          <div className="relative bg-[#FFF8EB] text-[#1d1c16] rounded-xl sm:rounded-3xl p-3.5 sm:p-8 md:p-12 text-center shadow-xl border border-[#D6B56D]/50 overflow-hidden">
            <CornerFiligree position="top-left" size={20} />
            <CornerFiligree position="top-right" size={20} />
            <CornerFiligree position="bottom-left" size={20} />
            <CornerFiligree position="bottom-right" size={20} />

            {/* Bismillah Calligraphy */}
            <div className="mb-1 sm:mb-3">
              <p className="font-serif text-lg sm:text-2xl text-[#745B1C] tracking-wider leading-snug">
                {weddingConfig.bismillah}
              </p>
              <span className="text-[8px] sm:text-[9.5px] font-sans uppercase tracking-[0.15em] text-[#717975] block mt-0.5">
                {weddingConfig.bismillahTranslation}
              </span>
            </div>

            {/* Families Subheading */}
            <p className="text-[9px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#701E32] mb-0.5">
              Together With Their Families
            </p>
            <p className="font-cormorant italic text-xs sm:text-sm text-[#745B1C] mb-0.5">
              {weddingConfig.bride.parents} &amp; {weddingConfig.groom.parents}
            </p>
            <p className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.12em] text-[#123D32] max-w-sm mx-auto mb-2 sm:mb-4">
              Request the honour of your presence at the celebration of
            </p>

            {/* Event Prominent Badge */}
            <div className="inline-block mb-2 sm:mb-4">
              <span className={`px-3.5 sm:px-5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.18em] shadow-sm border border-[#D6B56D] ${
                isBarat ? "bg-[#701E32] text-[#FFF8EB]" : "bg-[#123D32] text-[#FFF8EB]"
              }`}>
                {event.title}
              </span>
            </div>

            {/* Bride & Groom Couple Names */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 md:gap-6 my-1">
              <div className="flex flex-col items-center">
                <h1 className="font-serif text-xl sm:text-3xl md:text-4xl text-[#123D32] font-semibold tracking-tight uppercase">
                  {weddingConfig.bride.fullName}
                </h1>
                <span className="text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-wider text-[#B89555]">
                  Daughter of {weddingConfig.bride.parents}
                </span>
              </div>

              <div className="my-0.5 sm:my-0">
                <span className="w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-[#FAF5EB] border border-[#D6B56D]/50 flex items-center justify-center font-serif text-xs sm:text-base text-[#701E32] font-bold shadow-xs">
                  &amp;
                </span>
              </div>

              <div className="flex flex-col items-center">
                <h1 className="font-serif text-xl sm:text-3xl md:text-4xl text-[#123D32] font-semibold tracking-tight uppercase">
                  {weddingConfig.groom.fullName}
                </h1>
                <span className="text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-wider text-[#B89555]">
                  Son of {weddingConfig.groom.parents}
                </span>
              </div>
            </div>

            <JaliDivider className="my-2 sm:my-4" />

            {/* 2D Vector Couple Illustration Preview - Compact and Neatly Scaled on Mobile */}
            <div className="my-2 sm:my-4 max-w-[150px] sm:max-w-[210px] mx-auto relative rounded-lg sm:rounded-xl overflow-hidden p-1.5 sm:p-2.5 bg-white border border-[#D6B56D]/40 shadow-sm sm:shadow-md group">
              <div className="relative w-full aspect-[4/5] rounded-md sm:rounded-lg overflow-hidden bg-[#FAF5EB]">
                <Image
                  src={coupleVector}
                  alt={`${event.title} Couple Illustration`}
                  fill
                  priority
                  className="object-contain p-1 sm:p-1.5 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 150px, 210px"
                />
              </div>
              <div className="mt-1 text-center">
                <span className="text-[7.5px] sm:text-[9px] uppercase font-sans font-semibold tracking-[0.15em] text-[#B89555]">
                  2D Wedding Stationery Portrait
                </span>
              </div>
            </div>

            {/* Date, Time & Venue Key Highlights */}
            <div className="max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5 mt-2 sm:mt-4 pt-2 sm:pt-3 border-t border-[#D6B56D]/30 text-left">
              <div className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg bg-white border border-[#D6B56D]/20">
                <Calendar className="w-3.5 h-3.5 text-[#B89555] shrink-0" />
                <div>
                  <p className="text-[10px] sm:text-[11px] font-sans font-semibold text-[#123D32] uppercase tracking-wide">
                    {event.dateDisplay}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#717975] font-sans">{event.timeDisplay}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg bg-white border border-[#D6B56D]/20">
                <MapPin className="w-3.5 h-3.5 text-[#B89555] shrink-0" />
                <div>
                  <p className="text-[10px] sm:text-[11px] font-sans font-semibold text-[#123D32] uppercase tracking-wide">
                    {event.venue}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#717975] font-sans">{event.address}, {event.city}</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons - Compact & Stacked/Grid on Mobile */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 mt-3 sm:mt-5">
              <a
                href="#details"
                className="px-4 py-2 sm:py-2.5 rounded-full bg-[#123D32] text-[#FFF8EB] hover:bg-[#1a5244] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-all shadow-sm font-sans text-center"
              >
                View Event Details
              </a>

              <a
                href="#rsvp"
                className="px-4 py-2 sm:py-2.5 rounded-full bg-[#701E32] text-[#FFF8EB] hover:bg-[#8e2840] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-all shadow-sm font-sans text-center"
              >
                Confirm Attendance
              </a>

              <Link
                href={isBarat ? "/walima" : "/barat"}
                className="px-4 py-2 sm:py-2.5 rounded-full bg-[#FAF5EB] text-[#123D32] hover:bg-[#D6B56D]/20 border border-[#D6B56D] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-all shadow-xs font-sans text-center"
              >
                {isBarat ? "Go to Walima Page →" : "Go to Barat Page →"}
              </Link>
            </div>

            {/* Scroll Indicator */}
            <div className="mt-3 sm:mt-4 flex flex-col items-center text-[#B89555] animate-bounce">
              <span className="text-[8px] sm:text-[9px] font-sans uppercase tracking-widest">
                Scroll to Explore
              </span>
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
        </MughalArchFrame>
      </div>
    </section>
  );
}
