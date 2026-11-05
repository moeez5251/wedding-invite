"use client";

import Image from "next/image";
import Link from "next/link";
import { CornerFiligree, JaliDivider } from "@/components/decorations/MughalOrnaments";
import { ArrowRight } from "lucide-react";

interface FinalClosingProps {
  currentEvent: "barat" | "walima";
}

export function FinalClosingSection({ currentEvent }: FinalClosingProps) {
  const isBarat = currentEvent === "barat";
  const nextEventKey = isBarat ? "walima" : "barat";
  const nextEventTitle = isBarat ? "EXPLORE THE WALIMA CELEBRATION" : "EXPLORE THE ROYAL BARAT";
  const coupleImage = isBarat
    ? "/images/couple/couple-barat.jpg"
    : "/images/couple/couple-walima.jpg";

  return (
    <section className="w-full py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-transparent via-[#D6B56D]/10 to-[#123D32]/10 relative overflow-hidden text-center">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-[#FFF8EB] rounded-3xl p-8 sm:p-14 border border-[#D6B56D]/50 shadow-2xl overflow-hidden">
          <CornerFiligree position="top-left" size={44} />
          <CornerFiligree position="top-right" size={44} />
          <CornerFiligree position="bottom-left" size={44} />
          <CornerFiligree position="bottom-right" size={44} />

          {/* Calligraphic Blessing */}
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#B89555] block mb-2">
            Heirloom Stationery Suite
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#123D32] tracking-wide mb-3">
            {isBarat
              ? "WE LOOK FORWARD TO CELEBRATING WITH YOU"
              : "YOUR PRESENCE IS OUR GREATEST BLESSING"}
          </h2>
          <p className="font-cormorant italic text-xl sm:text-2xl text-[#701E32] max-w-xl mx-auto">
            Ayesha &amp; Muhammad
          </p>

          <JaliDivider />

          {/* 2D Vector Couple Illustration Portrait */}
          <div className="my-8 max-w-sm mx-auto relative rounded-2xl overflow-hidden p-3 bg-white border border-[#D6B56D]/40 shadow-xl group">
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#FAF5EB]">
              <Image
                src={coupleImage}
                alt={`${isBarat ? "Barat" : "Walima"} Couple Illustration`}
                fill
                className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, 400px"
              />
            </div>
            <div className="mt-3 text-center">
              <span className="text-[10px] uppercase font-sans font-semibold tracking-[0.25em] text-[#B89555]">
                {isBarat ? "Imperial Barat Couple" : "Regal Walima Couple"}
              </span>
            </div>
          </div>

          <p className="font-cormorant italic text-[#745B1C] max-w-lg mx-auto text-base sm:text-lg mb-8">
            Please turn the page to discover the complementary celebrations of our wedding.
          </p>

          {/* Smooth navigation transition to the other event page */}
          <div className="flex justify-center">
            <Link
              href={`/${nextEventKey}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#123D32] text-[#FFF8EB] hover:bg-[#701E32] text-xs font-sans font-semibold uppercase tracking-[0.2em] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 group"
            >
              <span>{nextEventTitle}</span>
              <ArrowRight className="w-4 h-4 text-[#D6B56D] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
