"use client";

import { useState } from "react";
import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { RoyalLockGate } from "@/components/hero/RoyalLockGate";
import {
  BismillahArabic,
  RoyalOrnamentDivider,
  HangingLanternSVG,
  BaratHorseIcon,
  MosqueSkylineSVG,
} from "@/components/decorations/RoyalCardElements";
import { WeddingCountdown } from "@/components/countdown/WeddingCountdown";
import { FloatingPetals } from "@/components/decorations/MughalOrnaments";
import { useDiagonalTransition } from "@/components/transitions/DiagonalSplitTransition";
import { ArrowRight, Share2, Check } from "lucide-react";

export default function BaratPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const event = weddingConfig.events.barat;
  const { bride, groom, awaitingPresenceText } = weddingConfig;
  const { navigateWithDiagonalSplit, prefetchPage } = useDiagonalTransition();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Barat Ceremony of ${groom.name} & ${bride.name}`,
        text: `You are cordially invited to celebrate the Royal Barat Ceremony of ${groom.fullName} & ${bride.fullName} on ${event.dateDisplay}.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSwitchToWalima = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateWithDiagonalSplit("/walima");
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0d0205] text-[#FFF8EB] flex flex-col font-sans overflow-x-hidden">
      {/* 1. ROYAL UNLOCKING GATE EFFECT SPECIFIC TO BARAT */}
      <RoyalLockGate
        isUnlocked={isUnlocked}
        onUnlock={() => setIsUnlocked(true)}
        eventTheme="crimson"
        title="Barat Ceremony — Private Invitation"
      />

      {/* BACKGROUND MUGHAL PALACE ARCHWAY WITH RED ROSES */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="/images/backgrounds/barat-arch-backdrop.jpg"
          alt="Barat Royal Archway"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#120205]/85" />
      </div>

      <FloatingPetals count={10} />

      <main className="relative z-10 w-full min-h-screen flex flex-col items-center pt-20 sm:pt-24 pb-16 px-3 sm:px-6 md:px-8">
        {/* CARD HERO SECTION MATCHING REFERENCE DESIGN */}
        <div className="relative w-full max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#D6B56D]/80 bg-[#1a0408] text-[#FFF8EB] p-5 sm:p-10 md:p-14 overflow-hidden shadow-2xl">
          {/* Corner Flourishes */}
          <div className="absolute top-3 left-3 w-8 sm:w-12 h-8 sm:h-12 border-t-2 border-l-2 border-[#D6B56D]/80 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-3 right-3 w-8 sm:w-12 h-8 sm:h-12 border-t-2 border-r-2 border-[#D6B56D]/80 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-8 sm:w-12 h-8 sm:h-12 border-b-2 border-l-2 border-[#D6B56D]/80 rounded-bl-xl pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-8 sm:w-12 h-8 sm:h-12 border-b-2 border-r-2 border-[#D6B56D]/80 rounded-br-xl pointer-events-none" />

          {/* Hanging Lanterns */}
          <div className="absolute top-0 left-3 sm:left-6 pointer-events-none opacity-90 z-10">
            <HangingLanternSVG className="w-8 sm:w-10 h-20 sm:h-28" />
          </div>
          <div className="absolute top-0 right-3 sm:right-6 pointer-events-none opacity-90 z-10">
            <HangingLanternSVG className="w-8 sm:w-10 h-20 sm:h-28" />
          </div>

          {/* BISMILLAH */}
          <div className="text-center pt-2 sm:pt-4 mb-3 sm:mb-5">
            <BismillahArabic className="text-[#D6B56D]" />
            <RoyalOrnamentDivider className="my-3 text-[#D6B56D]" />
          </div>

          {/* PARENTS & INVITATION CALL */}
          <div className="text-center space-y-1 sm:space-y-2 mb-6 sm:mb-8">
            <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#e0cfab] font-medium">
              Together with their families
            </p>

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
              Cordially invite you to celebrate the royal barat ceremony
            </p>
          </div>

          {/* DEDICATED BARAT CEREMONY HIGHLIGHT BOX (DRESS CODE REMOVED) */}
          <div className="max-w-md mx-auto my-6 sm:my-8 rounded-2xl p-6 sm:p-8 border-2 border-[#D6B56D] bg-[#28060d] text-center relative overflow-hidden">
            <div className="flex items-center justify-center gap-3 mb-2">
              <BaratHorseIcon className="w-10 h-10 sm:w-12 sm:h-12 text-[#D6B56D]" />
              <h2 className="font-serif text-3xl sm:text-4xl text-[#ffe39f] font-normal italic tracking-wide">
                The Barat
              </h2>
            </div>
            <p className="font-serif text-sm sm:text-base text-[#e8d7b5] tracking-wide mt-2">
              {event.dateDisplay}
            </p>
            <p className="font-serif text-sm sm:text-base text-[#D6B56D] tracking-wider mt-1 font-semibold">
             Departure at {event.timeDisplay}
            </p>
          </div>

          {/* CARD FOOTER (LOCATION REMOVED) */}
          <div className="text-center pt-2 sm:pt-4 space-y-2">
            <p className="font-serif text-sm sm:text-base text-[#e8d7b5] italic">
              Your presence will <span className="underline decoration-[#D6B56D] decoration-1 underline-offset-4">make our happiness complete</span>
            </p>

            <RoyalOrnamentDivider className="my-3 text-[#D6B56D]" />

            <p className="font-serif text-base sm:text-xl text-[#ffe39f] italic tracking-wider">
              {awaitingPresenceText}
            </p>
          </div>

          <div className="mt-6 pt-2">
            <MosqueSkylineSVG className="text-[#D6B56D]/40" />
          </div>
        </div>

        {/* QUICK ACTION BAR */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 relative z-20">
          <button
            onClick={handleShare}
            type="button"
            className="px-5 py-2.5 rounded-full bg-[#20050b] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#1a0408] transition-colors flex items-center gap-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Share2 className="w-3.5 h-3.5 text-[#D6B56D]" />}
            <span>{copied ? "Link Copied!" : "Share Invitation"}</span>
          </button>
        </div>

        {/* COUNTDOWN TO BARAT */}
        <div className="w-full max-w-4xl my-8">
          <WeddingCountdown
            targetDate={event.date}
            title="COUNTDOWN TO THE ROYAL BARAT"
            themeColor="#D6B56D"
          />
        </div>

        {/* SEAMLESS DIAGONAL SPLIT TRANSITION TO WALIMA PAGE */}
        <div className="w-full max-w-4xl my-8 text-center">
          <button
            onClick={handleSwitchToWalima}
            onMouseEnter={() => prefetchPage("/walima")}
            onTouchStart={() => prefetchPage("/walima")}
            type="button"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#0a2820] border-2 border-[#D6B56D] text-sm font-sans font-semibold uppercase tracking-widest text-[#ffe39f] hover:bg-[#11382e] transition-colors cursor-pointer group"
          >
            <span>Proceed to Walima Invitation Page</span>
            <ArrowRight className="w-4 h-4 text-[#D6B56D] group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-8 px-4 text-center border-t border-[#D6B56D]/20 bg-black/60 text-xs text-[#D6B56D]/70 font-sans">
        <p className="tracking-widest uppercase text-[11px] text-[#ffe4a0]">
          {weddingConfig.monogram} • Royal Barat Ceremony
        </p>
        <p className="text-[10px] text-[#FFF8EB]/50 mt-1">
          Your presence will make our happiness complete
        </p>
      </footer>
    </div>
  );
}
