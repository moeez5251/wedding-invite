"use client";

import { useState } from "react";
import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { RoyalLockGate } from "@/components/hero/RoyalLockGate";
import {
  BismillahArabic,
  RoyalOrnamentDivider,
  HangingLanternSVG,
  WalimaClocheIcon,
  MosqueSkylineSVG,
} from "@/components/decorations/RoyalCardElements";
import { WeddingCountdown } from "@/components/countdown/WeddingCountdown";
import { VenueSection } from "@/components/venue/VenueSection";
import { FloatingPetals } from "@/components/decorations/MughalOrnaments";
import { MapPin, Share2, Check, ArrowRight } from "lucide-react";
import { useDiagonalTransition } from "@/components/transitions/DiagonalSplitTransition";

export default function WalimaPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const event = weddingConfig.events.walima;
  const { bride, groom, venueTitle, awaitingPresenceText } = weddingConfig;
  const { navigateWithDiagonalSplit, prefetchPage } = useDiagonalTransition();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Walima Reception of ${groom.name} & ${bride.name}`,
        text: `You are cordially invited to celebrate the Royal Walima Reception of ${groom.fullName} & ${bride.fullName} at ${event.venue}.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSwitchToBarat = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateWithDiagonalSplit("/barat");
  };

  return (
    <div className="relative w-full min-h-screen bg-[#02100c] text-[#FFF8EB] flex flex-col font-sans overflow-x-hidden">
      {/* 1. ROYAL UNLOCKING GATE SPECIFIC TO WALIMA */}
      <RoyalLockGate
        isUnlocked={isUnlocked}
        onUnlock={() => setIsUnlocked(true)}
        eventTheme="emerald"
        title="Walima Reception — Private Invitation"
      />

      {/* BACKGROUND MUGHAL PALACE ARCHWAY IN EMERALD & GOLD */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="/images/backgrounds/walima-arch-backdrop.jpg"
          alt="Walima Royal Archway"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#02100c]/85" />
      </div>

      <FloatingPetals count={10} />

      <main className="relative z-10 w-full min-h-screen flex flex-col items-center pt-20 sm:pt-24 pb-16 px-3 sm:px-6 md:px-8">
        {/* CARD HERO SECTION IN ROYAL EMERALD THEME */}
        <div className="relative w-full max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#D6B56D]/80 bg-[#041a13] text-[#FFF8EB] p-5 sm:p-10 md:p-14 overflow-hidden shadow-2xl">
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
              Cordially invite you to celebrate the royal walima reception
            </p>
          </div>

          {/* DEDICATED WALIMA CEREMONY HIGHLIGHT BOX */}
          <div className="max-w-md mx-auto my-6 sm:my-8 rounded-2xl p-6 sm:p-8 border-2 border-[#D6B56D] bg-[#092b21] text-center relative overflow-hidden">
            <div className="flex items-center justify-center gap-3 mb-2">
              <WalimaClocheIcon className="w-10 h-10 sm:w-12 sm:h-12 text-[#D6B56D]" />
              <h2 className="font-serif text-3xl sm:text-4xl text-[#ffe39f] font-normal italic tracking-wide">
                The Walima
              </h2>
            </div>
            <p className="font-serif text-sm sm:text-base text-[#e8d7b5] tracking-wide mt-2">
              {event.dateDisplay}
            </p>
            <p className="font-serif text-sm sm:text-base text-[#D6B56D] tracking-wider mt-1 font-semibold">
              {event.timeDisplay}
            </p>
          </div>

          {/* VENUE & FOOTER OF CARD */}
          <div className="text-center pt-2 sm:pt-4 space-y-2">
            <p className="font-serif text-sm sm:text-base text-[#e8d7b5] italic">
              Your presence will <span className="underline decoration-[#D6B56D] decoration-1 underline-offset-4">make our happiness complete</span>
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <div className="w-8 sm:w-14 h-px bg-[#D6B56D]/60" />
              <h3 className="font-serif text-xl sm:text-2xl text-[#ffe39f] italic">
                {venueTitle}
              </h3>
              <div className="w-8 sm:w-14 h-px bg-[#D6B56D]/60" />
            </div>

            <p className="font-sans text-sm sm:text-base text-[#FFF8EB] font-medium tracking-wide">
              {event.venue}
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#D6B56D]/80">
              {event.address}, {event.city}, Pakistan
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
          <a
            href={event.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#05261d] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#041a14] transition-colors flex items-center gap-2"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Open Google Maps</span>
          </a>
        
          <button
            onClick={handleShare}
            type="button"
            className="px-5 py-2.5 rounded-full bg-[#05261d] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#041a14] transition-colors flex items-center gap-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? "Link Copied!" : "Share Invitation"}</span>
          </button>
        </div>

        {/* COUNTDOWN TO WALIMA */}
        <div className="w-full max-w-4xl my-8">
          <WeddingCountdown
            targetDate={event.date}
            title="COUNTDOWN TO THE WALIMA RECEPTION"
            themeColor="#D6B56D"
          />
        </div>

        {/* VENUE & LOCATION MAP SECTION */}
        <div id="venue" className="w-full max-w-4xl my-6">
          <VenueSection eventKey="walima" event={event} />
        </div>

        {/* SEAMLESS DIAGONAL SPLIT TRANSITION TO BARAT PAGE */}
        <div className="w-full max-w-4xl my-8 text-center">
          <button
            onClick={handleSwitchToBarat}
            onMouseEnter={() => prefetchPage("/barat")}
            onTouchStart={() => prefetchPage("/barat")}
            type="button"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#3e0a15] border-2 border-[#D6B56D] text-sm font-sans font-semibold uppercase tracking-widest text-[#ffe39f] hover:bg-[#520f1e] transition-colors cursor-pointer group"
          >
            <span>Back to Barat Invitation Page</span>
            <ArrowRight className="w-4 h-4 text-[#D6B56D] group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-8 px-4 text-center border-t border-[#D6B56D]/20 bg-black/60 text-xs text-[#D6B56D]/70 font-sans">
        <p className="tracking-widest uppercase text-[11px] text-[#ffe4a0]">
          {weddingConfig.monogram} • Royal Walima Reception
        </p>
        <p className="text-[10px] text-[#FFF8EB]/50 mt-1">
          {event.venue}, {event.city}, Pakistan
        </p>
      </footer>
    </div>
  );
}
