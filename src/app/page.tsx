import Image from "next/link";
import Link from "next/link";
import NextImage from "next/image";
import { weddingConfig } from "@/config/wedding";
import { MughalArchFrame, CornerFiligree, JaliDivider, FloatingPetals } from "@/components/decorations/MughalOrnaments";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

export default function HomePage() {
  const barat = weddingConfig.events.barat;
  const walima = weddingConfig.events.walima;

  return (
    <div className="w-full min-h-screen bg-[#FFF8EB] text-[#1d1c16] flex flex-col font-sans">
      {/* HERO SECTION — LUXURY WEDDING INVITATION COVER */}
      <section className="relative w-full flex flex-col items-center justify-center pt-16 pb-8 md:pt-24 md:pb-16 px-3 sm:px-6 md:px-8 bg-gradient-to-b from-[#00261E] via-[#123D32] to-[#490017] text-[#FFF8EB] overflow-hidden">
        {/* Floating Petals and Ambient Glow */}
        <FloatingPetals count={10} />
        <div className="absolute top-1/4 left-10 w-48 sm:w-96 h-48 sm:h-96 rounded-full bg-[#D6B56D]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-48 sm:w-96 h-48 sm:h-96 rounded-full bg-[#701E32]/25 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl w-full mx-auto">
          <MughalArchFrame borderColor="#D6B56D">
            <div className="relative bg-[#FFF8EB] text-[#1d1c16] rounded-xl sm:rounded-3xl p-3.5 sm:p-8 md:p-14 text-center shadow-xl border border-[#D6B56D]/50 overflow-hidden">
              <CornerFiligree position="top-left" size={24} />
              <CornerFiligree position="top-right" size={24} />
              <CornerFiligree position="bottom-left" size={24} />
              <CornerFiligree position="bottom-right" size={24} />

              {/* Bismillah Calligraphy */}
              <div className="mb-1 sm:mb-3">
                <p className="font-serif text-lg sm:text-3xl text-[#745B1C] tracking-wider leading-snug">
                  {weddingConfig.bismillah}
                </p>
                <span className="text-[8px] sm:text-[9.5px] font-sans uppercase tracking-[0.16em] text-[#717975] block mt-0.5">
                  {weddingConfig.bismillahTranslation}
                </span>
              </div>

              {/* Introduction */}
              <p className="text-[9px] sm:text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#701E32] mb-0.5">
                Together With Their Families
              </p>
              <p className="font-cormorant italic text-xs sm:text-base text-[#745B1C] mb-1">
                {weddingConfig.bride.parents} &amp; {weddingConfig.groom.parents}
              </p>
              <p className="text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.12em] text-[#123D32] max-w-sm mx-auto mb-2 sm:mb-4">
                Request the honour of your presence at the wedding celebration of
              </p>

              {/* Bride & Groom Couple Names */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 md:gap-6 my-1">
                <div className="flex flex-col items-center">
                  <h1 className="font-serif text-xl sm:text-3xl md:text-5xl text-[#123D32] font-semibold tracking-tight uppercase">
                    {weddingConfig.bride.fullName}
                  </h1>
                  <span className="text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-wider text-[#B89555]">
                    Daughter of {weddingConfig.bride.parents}
                  </span>
                </div>

                <div className="my-0.5 sm:my-0">
                  <span className="w-6 h-6 sm:w-11 sm:h-11 rounded-full bg-[#FAF5EB] border border-[#D6B56D]/50 flex items-center justify-center font-serif text-xs sm:text-xl text-[#701E32] font-bold shadow-xs">
                    &amp;
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <h1 className="font-serif text-xl sm:text-3xl md:text-5xl text-[#123D32] font-semibold tracking-tight uppercase">
                    {weddingConfig.groom.fullName}
                  </h1>
                  <span className="text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-wider text-[#B89555]">
                    Son of {weddingConfig.groom.parents}
                  </span>
                </div>
              </div>

              <JaliDivider className="my-2 sm:my-4" />

              {/* 2D Vector Couple Artwork on Cover */}
              <div className="my-2 sm:my-4 max-w-[150px] sm:max-w-[210px] mx-auto relative rounded-lg sm:rounded-xl overflow-hidden p-1.5 sm:p-2.5 bg-white border border-[#D6B56D]/40 shadow-sm sm:shadow-md group">
                <div className="relative w-full aspect-[4/5] rounded-md sm:rounded-lg overflow-hidden bg-[#FAF5EB]">
                  <NextImage
                    src="/images/couple/couple-barat.jpg"
                    alt="Royal Pakistani Wedding Couple Vector"
                    fill
                    priority
                    className="object-contain p-1 sm:p-1.5 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 150px, 210px"
                  />
                </div>
                <div className="mt-1 text-center">
                  <span className="text-[7.5px] sm:text-[9px] uppercase font-sans font-semibold tracking-[0.16em] text-[#B89555]">
                    Imperial Stationery Suite • Lahore
                  </span>
                </div>
              </div>

              {/* Tagline / Message */}
              <p className="font-cormorant italic text-xs sm:text-base text-[#745B1C] max-w-sm sm:max-w-lg mx-auto mb-3 sm:mb-6">
                &ldquo;Two hearts, two families, united in grace and love under the divine blessings of Allah Almighty.&rdquo;
              </p>

              {/* TWO SEPARATE EVENT CARDS SELECTION */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 max-w-2xl mx-auto pt-2 text-left">
                {/* Barat Card Option */}
                <Link
                  href="/barat"
                  className="group relative bg-gradient-to-br from-[#701E32] to-[#490017] text-[#FFF8EB] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#D6B56D] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[9px] font-sans uppercase font-bold tracking-[0.18em] text-[#D6B56D] block mb-0.5">
                      Event 01
                    </span>
                    <h3 className="font-serif text-lg sm:text-2xl font-bold tracking-wide">
                      The Barat
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#FFF8EB]/80 mt-0.5 line-clamp-2 font-cormorant italic">
                      Royal procession, traditional crimson ceremonies, and rukhsati celebration.
                    </p>
                  </div>

                  <div className="mt-3 pt-2 sm:pt-3 border-t border-[#D6B56D]/30 flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="text-[#D6B56D] font-sans font-medium">
                      Friday, 11 Dec 2026
                    </span>
                    <span className="flex items-center gap-1 font-sans font-bold uppercase tracking-wider text-white group-hover:translate-x-1 transition-transform">
                      Explore Barat <ArrowRight className="w-3.5 h-3.5 text-[#D6B56D]" />
                    </span>
                  </div>
                </Link>

                {/* Walima Card Option */}
                <Link
                  href="/walima"
                  className="group relative bg-gradient-to-br from-[#123D32] to-[#00261E] text-[#FFF8EB] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#D6B56D] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[9px] font-sans uppercase font-bold tracking-[0.18em] text-[#D6B56D] block mb-0.5">
                      Event 02
                    </span>
                    <h3 className="font-serif text-lg sm:text-2xl font-bold tracking-wide">
                      The Walima
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#FFF8EB]/80 mt-0.5 line-clamp-2 font-cormorant italic">
                      Imperial reception, emerald elegance, grateful prayers, and dinner feast.
                    </p>
                  </div>

                  <div className="mt-3 pt-2 sm:pt-3 border-t border-[#D6B56D]/30 flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="text-[#D6B56D] font-sans font-medium">
                      Sunday, 13 Dec 2026
                    </span>
                    <span className="flex items-center gap-1 font-sans font-bold uppercase tracking-wider text-white group-hover:translate-x-1 transition-transform">
                      Explore Walima <ArrowRight className="w-3.5 h-3.5 text-[#D6B56D]" />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </MughalArchFrame>
        </div>
      </section>

      {/* OVERVIEW SECTION: EVENTS AT A GLANCE */}
      <section className="w-full py-8 sm:py-16 px-3 sm:px-6 md:px-8 max-w-5xl mx-auto text-center">
        <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B89555] block mb-1.5">
          Wedding Itinerary
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl text-[#123D32] tracking-wide">
          Two Joyous Celebrations
        </h2>
        <JaliDivider className="my-2 sm:my-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 mt-4 sm:mt-8 text-left">
          {/* Barat Summary */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-8 border border-[#701E32]/30 shadow-md sm:shadow-lg relative overflow-hidden">
            <span className="px-2 py-0.5 rounded-full bg-[#701E32] text-[#FFF8EB] text-[9px] sm:text-[10px] uppercase font-sans font-bold tracking-wider inline-block mb-2">
              BARAT PROCESSION
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#123D32]">
              The Barat
            </h3>
            <div className="space-y-1.5 my-3 text-xs sm:text-sm text-[#1d1c16]">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#701E32]" />
                <span className="font-sans text-[11px] sm:text-sm">{barat.dateDisplay} • {barat.timeDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#701E32]" />
                <span className="font-sans text-[11px] sm:text-sm">{barat.venue} — {barat.hall}</span>
              </div>
            </div>
            <p className="text-xs text-[#717975] font-cormorant italic mb-4">
              {barat.tagline}
            </p>
            <Link
              href="/barat"
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#701E32] text-[#FFF8EB] text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-wider hover:bg-[#8e2840] transition-colors shadow-sm"
            >
              <span>View Full Barat Invitation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D6B56D]" />
            </Link>
          </div>

          {/* Walima Summary */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-8 border border-[#123D32]/30 shadow-md sm:shadow-lg relative overflow-hidden">
            <span className="px-2 py-0.5 rounded-full bg-[#123D32] text-[#FFF8EB] text-[9px] sm:text-[10px] uppercase font-sans font-bold tracking-wider inline-block mb-2">
              ROYAL RECEPTION
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#123D32]">
              The Walima
            </h3>
            <div className="space-y-1.5 my-3 text-xs sm:text-sm text-[#1d1c16]">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#123D32]" />
                <span className="font-sans text-[11px] sm:text-sm">{walima.dateDisplay} • {walima.timeDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#123D32]" />
                <span className="font-sans text-[11px] sm:text-sm">{walima.venue} — {walima.hall}</span>
              </div>
            </div>
            <p className="text-xs text-[#717975] font-cormorant italic mb-4">
              {walima.tagline}
            </p>
            <Link
              href="/walima"
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#123D32] text-[#FFF8EB] text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-wider hover:bg-[#1a5244] transition-colors shadow-sm"
            >
              <span>View Full Walima Invitation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D6B56D]" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-8 px-4 bg-[#123D32] text-[#FFF8EB] text-center border-t border-[#D6B56D]/30 mt-auto">
        <div className="max-w-md mx-auto space-y-2">
          <div className="w-8 h-8 rounded-full bg-[#D6B56D] text-[#123D32] mx-auto flex items-center justify-center font-serif font-bold text-xs">
            {weddingConfig.monogram}
          </div>
          <p className="font-serif text-base tracking-wide">
            {weddingConfig.bride.fullName} &amp; {weddingConfig.groom.fullName}
          </p>
          <p className="text-[10px] text-[#D6B56D] uppercase tracking-widest font-sans">
            Pearl Continental Lahore • December 2026
          </p>
          <p className="text-[10px] text-[#FAF5EB]/60 font-cormorant italic pt-1">
            Crafted with love and prayers for an everlasting union.
          </p>
        </div>
      </footer>
    </div>
  );
}
