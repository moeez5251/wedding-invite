"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { weddingConfig } from "@/config/wedding";
import { RoyalLockGate } from "@/components/hero/RoyalLockGate";
import { RoyalInvitationCard } from "@/components/wedding/RoyalInvitationCard";
import { FloatingPetals } from "@/components/decorations/MughalOrnaments";
import { MapPin, CalendarPlus, ArrowRight, Share2, Check } from "lucide-react";
import { downloadCalendarEvent } from "@/lib/calendar";
import { useDiagonalTransition } from "@/components/transitions/DiagonalSplitTransition";

export default function HomePage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const barat = weddingConfig.events.barat;
  const walima = weddingConfig.events.walima;
  const { navigateWithDiagonalSplit, prefetchPage } = useDiagonalTransition();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Wedding of Ayesha & Muhammad",
        text: "You are cordially invited to celebrate the Barat & Walima of Ayesha & Muhammad in Lahore.",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNavigate = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateWithDiagonalSplit(path);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0d0205] text-[#FFF8EB] flex flex-col font-sans overflow-x-hidden">
      {/* 1. ROYAL PRIVATE INVITATION UNLOCK GATE */}
      <RoyalLockGate
        isUnlocked={isUnlocked}
        onUnlock={() => setIsUnlocked(true)}
        eventTheme="crimson"
        title="This Wedding Invitation is Private"
      />

      {/* BACKGROUND MUGHAL PALACE ARCHWAY */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="/images/backgrounds/barat-arch-backdrop.jpg"
          alt="Royal Arch Palace with Red Roses"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#120205]/85" />
      </div>

      <FloatingPetals count={10} />

      {/* MAIN CONTAINER */}
      <main className="relative z-10 w-full min-h-screen flex flex-col items-center justify-start pt-20 sm:pt-24 pb-16 px-3 sm:px-6 md:px-8">
        <div className="w-full max-w-4xl mx-auto my-auto">
          <RoyalInvitationCard />
        </div>

        {/* QUICK ACTION BAR */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 relative z-20">
          <a
            href={barat.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#1e0409] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#180307] transition-colors flex items-center gap-2"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Open Google Maps</span>
          </a>

          <button
            onClick={() => downloadCalendarEvent("barat")}
            type="button"
            className="px-5 py-2.5 rounded-full bg-[#1e0409] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#180307] transition-colors flex items-center gap-2"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Save Dates to Calendar</span>
          </button>

          <button
            onClick={handleShare}
            type="button"
            className="px-5 py-2.5 rounded-full bg-[#1e0409] border border-[#D6B56D]/60 text-xs uppercase font-sans font-semibold tracking-wider text-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#180307] transition-colors flex items-center gap-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? "Link Copied!" : "Share Invitation"}</span>
          </button>
        </div>

        {/* EXPLORE INDEPENDENT PAGES BANNER WITH DIAGONAL SPLIT TRANSITION */}
        <div className="w-full max-w-4xl mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            onClick={(e) => handleNavigate(e, "/barat")}
            onMouseEnter={() => prefetchPage("/barat")}
            onTouchStart={() => prefetchPage("/barat")}
            className="p-5 rounded-2xl bg-[#28060d] border border-[#D6B56D]/60 flex items-center justify-between hover:bg-[#380913] transition-colors cursor-pointer group"
          >
            <div>
              <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#D6B56D]">
                Independent Page
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#ffe5a3]">
                Full Barat Invitation &amp; RSVP
              </h3>
              <p className="text-xs text-[#e8d7b5]/80 font-sans mt-0.5">
                {barat.dateDisplay} • {barat.venue}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#D6B56D] group-hover:translate-x-1.5 transition-transform" />
          </div>

          <div
            onClick={(e) => handleNavigate(e, "/walima")}
            onMouseEnter={() => prefetchPage("/walima")}
            onTouchStart={() => prefetchPage("/walima")}
            className="p-5 rounded-2xl bg-[#092b21] border border-[#D6B56D]/60 flex items-center justify-between hover:bg-[#0e3b2e] transition-colors cursor-pointer group"
          >
            <div>
              <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#D6B56D]">
                Independent Page
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#ffe5a3]">
                Full Walima Invitation &amp; RSVP
              </h3>
              <p className="text-xs text-[#e8d7b5]/80 font-sans mt-0.5">
                {walima.dateDisplay} • {walima.venue}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#D6B56D] group-hover:translate-x-1.5 transition-transform" />
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-8 px-4 text-center border-t border-[#D6B56D]/20 bg-black/60 text-xs text-[#D6B56D]/70 font-sans">
        <p className="tracking-widest uppercase text-[11px] text-[#ffe4a0]">
          {weddingConfig.monogram} • Imperial Pakistani Wedding Suite
        </p>
        <p className="text-[10px] text-[#FFF8EB]/50 mt-1">
          Pearl Continental Hotel Lahore, Pakistan
        </p>
      </footer>
    </div>
  );
}
