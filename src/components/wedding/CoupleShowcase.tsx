"use client";

import Image from "next/image";
import { CornerFiligree, JaliDivider } from "@/components/decorations/MughalOrnaments";

interface CoupleShowcaseProps {
  eventKey: "barat" | "walima";
}

export function CoupleShowcase({ eventKey }: CoupleShowcaseProps) {
  const isBarat = eventKey === "barat";

  const brideImage = isBarat
    ? "/images/bride/bride-barat.jpg"
    : "/images/bride/bride-walima.jpg";

  const groomImage = isBarat
    ? "/images/groom/groom-barat.jpg"
    : "/images/groom/groom-walima.jpg";

  const brideTag = isBarat
    ? "Crimson Zardozi Lehenga & Kundan Matha Patti"
    : "Champagne Silver Gota Peshwas & Pearls";

  const groomTag = isBarat
    ? "Ivory Raw Silk Sherwani & Kullah Turban"
    : "Imperial Emerald Velvet Prince Coat";

  return (
    <section className="w-full py-10 sm:py-16 px-3 sm:px-6 md:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6 sm:mb-12">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#B89555] block mb-1.5">
            The Royal Ensemble
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#123D32] tracking-wide">
            {isBarat ? "Barat Bridal & Groom Portraits" : "Walima Bride & Groom Showcase"}
          </h2>
          <p className="font-cormorant italic text-sm sm:text-lg md:text-xl text-[#745B1C] max-w-xl mx-auto mt-1 sm:mt-2 px-2">
            Exquisite 2D vector wedding stationery illustrations capturing royal Pakistani heritage
          </p>
          <JaliDivider className="my-3 sm:my-6" />
        </div>

        {/* 2-Column Side-by-Side Bridal & Groom Illustrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-stretch">
          {/* Bride Card */}
          <div className="relative bg-[#FFF8EB] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D6B56D]/40 shadow-lg sm:shadow-xl overflow-hidden flex flex-col items-center text-center group">
            <CornerFiligree position="top-left" size={24} />
            <CornerFiligree position="top-right" size={24} />

            <div className="relative w-full max-w-[200px] sm:max-w-[280px] md:max-w-[320px] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-[#D6B56D]/30 shadow-sm sm:shadow-md p-2 sm:p-3 mb-3 sm:mb-5">
              <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-[#FAF5EB]">
                <Image
                  src={brideImage}
                  alt="Bride Illustration"
                  fill
                  className="object-contain p-1.5 sm:p-2 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 200px, 350px"
                />
              </div>
            </div>

            <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#701E32]">
              The Dulhan
            </span>
            <h3 className="font-serif text-xl sm:text-3xl text-[#123D32] font-bold mt-0.5 sm:mt-1">
              Ayesha Khan
            </h3>
            <p className="text-[11px] sm:text-xs text-[#717975] mt-0.5 sm:mt-1 font-sans">
              Daughter of Mr. &amp; Mrs. Tariq Khan
            </p>
            <div className="mt-2.5 sm:mt-4 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#D6B56D]/15 border border-[#D6B56D]/30 text-[10px] sm:text-[11px] font-cormorant italic text-[#745B1C]">
              {brideTag}
            </div>
          </div>

          {/* Groom Card */}
          <div className="relative bg-[#FFF8EB] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D6B56D]/40 shadow-lg sm:shadow-xl overflow-hidden flex flex-col items-center text-center group">
            <CornerFiligree position="top-left" size={24} />
            <CornerFiligree position="top-right" size={24} />

            <div className="relative w-full max-w-[200px] sm:max-w-[280px] md:max-w-[320px] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-[#D6B56D]/30 shadow-sm sm:shadow-md p-2 sm:p-3 mb-3 sm:mb-5">
              <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-[#FAF5EB]">
                <Image
                  src={groomImage}
                  alt="Groom Illustration"
                  fill
                  className="object-contain p-1.5 sm:p-2 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 200px, 350px"
                />
              </div>
            </div>

            <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#123D32]">
              The Dulha
            </span>
            <h3 className="font-serif text-xl sm:text-3xl text-[#123D32] font-bold mt-0.5 sm:mt-1">
              Muhammad Ahmed
            </h3>
            <p className="text-[11px] sm:text-xs text-[#717975] mt-0.5 sm:mt-1 font-sans">
              Son of Mr. &amp; Mrs. Salman Ahmed
            </p>
            <div className="mt-2.5 sm:mt-4 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#D6B56D]/15 border border-[#D6B56D]/30 text-[10px] sm:text-[11px] font-cormorant italic text-[#745B1C]">
              {groomTag}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
