"use client";

import React from "react";
import { weddingConfig } from "@/config/wedding";
import {
  BismillahArabic,
  RoyalOrnamentDivider,
  HangingLanternSVG,
  BaratHorseIcon,
  WalimaClocheIcon,
  MosqueSkylineSVG,
} from "@/components/decorations/RoyalCardElements";
import { useDiagonalTransition } from "@/components/transitions/DiagonalSplitTransition";

interface RoyalInvitationCardProps {
  activeTab?: "all" | "barat" | "walima";
}

export function RoyalInvitationCard({ activeTab = "all" }: RoyalInvitationCardProps) {
  const { bride, groom, events, venueTitle, venueName, venueAddress, awaitingPresenceText } =
    weddingConfig;
  const { navigateWithDiagonalSplit, prefetchPage } = useDiagonalTransition();

  const handleCardClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateWithDiagonalSplit(path);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#D6B56D]/80 bg-[#1a0408] text-[#FFF8EB] p-5 sm:p-10 md:p-14 overflow-hidden">
      {/* Corner Filigrees */}
      <div className="absolute top-3 left-3 w-8 sm:w-12 h-8 sm:h-12 border-t-2 border-l-2 border-[#D6B56D]/80 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-3 right-3 w-8 sm:w-12 h-8 sm:h-12 border-t-2 border-r-2 border-[#D6B56D]/80 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-8 sm:w-12 h-8 sm:h-12 border-b-2 border-l-2 border-[#D6B56D]/80 rounded-bl-xl pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-8 sm:w-12 h-8 sm:h-12 border-b-2 border-r-2 border-[#D6B56D]/80 rounded-br-xl pointer-events-none" />

      {/* Hanging Lanterns on both upper sides */}
      <div className="absolute top-0 left-3 sm:left-6 pointer-events-none opacity-90 z-10">
        <HangingLanternSVG className="w-8 sm:w-10 h-20 sm:h-28" />
      </div>
      <div className="absolute top-0 right-3 sm:right-6 pointer-events-none opacity-90 z-10">
        <HangingLanternSVG className="w-8 sm:w-10 h-20 sm:h-28" />
      </div>

      {/* TOP HEADER: BISMILLAH CALLIGRAPHY */}
      <div className="text-center pt-2 sm:pt-4 mb-3 sm:mb-5">
        <BismillahArabic className="text-[#D6B56D]" />
        <RoyalOrnamentDivider className="my-3 text-[#D6B56D]" />
      </div>

      {/* INVITATION TEXT */}
      <div className="text-center space-y-1 sm:space-y-2 mb-6 sm:mb-8">
        <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#e0cfab] font-medium">
          Together with their families
        </p>

        {/* COUPLE NAMES */}
        <div className="py-2 sm:py-4">
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#ffe4a0] tracking-wide font-normal italic">
            {groom.fullName}{" "}
            <span className="font-serif not-italic text-2xl sm:text-4xl text-[#D6B56D] mx-2">
              &amp;
            </span>{" "}
            {bride.fullName}
          </h1>
        </div>

        <p className="font-serif text-sm sm:text-lg text-[#e8d7b5] italic tracking-wide">
          Cordially invite you to celebrate their wedding
        </p>
      </div>

      {/* DUAL EVENT TILES: BARAT & WALIMA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 my-6 sm:my-8 relative z-20">
        {/* BARAT TILE */}
        <div
          onClick={(e) => handleCardClick(e, "/barat")}
          onMouseEnter={() => prefetchPage("/barat")}
          onTouchStart={() => prefetchPage("/barat")}
          className="group relative rounded-2xl p-5 sm:p-7 border border-[#D6B56D]/70 bg-[#28060d] hover:bg-[#380913] transition-colors duration-200 flex flex-col items-center text-center cursor-pointer overflow-hidden"
        >
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#D6B56D]/50" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#D6B56D]/50" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#D6B56D]/50" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#D6B56D]/50" />

          {/* Icon & Title */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <BaratHorseIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[#D6B56D]" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#ffe39f] font-normal italic tracking-wide">
              {events.barat.title}
            </h2>
          </div>

          <p className="font-serif text-xs sm:text-sm text-[#e8d7b5] tracking-wide mt-1">
            {events.barat.dateDisplay}
          </p>
          <p className="font-serif text-xs sm:text-sm text-[#D6B56D] tracking-wider mt-0.5 font-medium">
            {events.barat.timeDisplay}
          </p>

          <span className="mt-4 px-4 py-1.5 rounded-full bg-[#D6B56D]/20 border border-[#D6B56D]/50 text-[10px] sm:text-xs uppercase font-sans tracking-widest text-[#FFF8EB] group-hover:bg-[#D6B56D] group-hover:text-[#1f040a] transition-all">
            View Barat Invitation →
          </span>
        </div>

        {/* WALIMA TILE */}
        <div
          onClick={(e) => handleCardClick(e, "/walima")}
          onMouseEnter={() => prefetchPage("/walima")}
          onTouchStart={() => prefetchPage("/walima")}
          className="group relative rounded-2xl p-5 sm:p-7 border border-[#D6B56D]/70 bg-[#081f18] hover:bg-[#0c2b21] transition-colors duration-200 flex flex-col items-center text-center cursor-pointer overflow-hidden"
        >
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#D6B56D]/50" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#D6B56D]/50" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#D6B56D]/50" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#D6B56D]/50" />

          {/* Icon & Title */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <WalimaClocheIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[#D6B56D]" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#ffe39f] font-normal italic tracking-wide">
              {events.walima.title}
            </h2>
          </div>

          <p className="font-serif text-xs sm:text-sm text-[#e8d7b5] tracking-wide mt-1">
            {events.walima.dateDisplay}
          </p>
          <p className="font-serif text-xs sm:text-sm text-[#D6B56D] tracking-wider mt-0.5 font-medium">
            {events.walima.timeDisplay}
          </p>

          <span className="mt-4 px-4 py-1.5 rounded-full bg-[#D6B56D]/20 border border-[#D6B56D]/50 text-[10px] sm:text-xs uppercase font-sans tracking-widest text-[#FFF8EB] group-hover:bg-[#D6B56D] group-hover:text-[#041712] transition-all">
            View Walima Invitation →
          </span>
        </div>
      </div>

      {/* VENUE & FOOTER SECTION */}
      <div className="text-center pt-2 sm:pt-4 space-y-2">
        <p className="font-serif text-sm sm:text-base text-[#e8d7b5] italic">
          Your presence will <span className="underline decoration-[#D6B56D] decoration-1 underline-offset-4">make our happiness complete</span>
        </p>

        {/* Venue Title */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <div className="w-8 sm:w-14 h-px bg-[#D6B56D]/60" />
          <h3 className="font-serif text-xl sm:text-2xl text-[#ffe39f] italic">
            {venueTitle}
          </h3>
          <div className="w-8 sm:w-14 h-px bg-[#D6B56D]/60" />
        </div>

        <p className="font-sans text-sm sm:text-base text-[#FFF8EB] font-medium tracking-wide">
          {venueName}
        </p>
        <p className="font-sans text-xs sm:text-sm text-[#D6B56D]/90">
          {venueAddress}
        </p>

        <RoyalOrnamentDivider className="my-3 text-[#D6B56D]" />

        <p className="font-serif text-base sm:text-xl text-[#ffe39f] italic tracking-wider">
          {awaitingPresenceText}
        </p>
      </div>

      {/* BOTTOM MOSQUE SILHOUETTE */}
      <div className="mt-6 pt-2">
        <MosqueSkylineSVG className="text-[#D6B56D]/40" />
      </div>
    </div>
  );
}
