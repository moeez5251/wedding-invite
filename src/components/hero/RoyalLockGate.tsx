"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Lock, Unlock } from "lucide-react";
import { BismillahArabic, HangingLanternSVG } from "@/components/decorations/RoyalCardElements";

const UNLOCK_KEY = "wedding_invitation_unlocked";

interface RoyalLockGateProps {
  onUnlock: () => void;
  isUnlocked: boolean;
  eventTheme?: "crimson" | "emerald";
  title?: string;
}

export function RoyalLockGate({
  onUnlock,
  isUnlocked,
  eventTheme = "crimson",
  title = "This Wedding Invitation is Private",
}: RoyalLockGateProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [alreadyUnlocked, setAlreadyUnlocked] = useState(false);
  // hydrated = false until useEffect runs (client-side only)
  // This prevents the flash: before we check sessionStorage, we show an
  // opaque black screen so the invitation content is NEVER visible.
  const [hydrated, setHydrated] = useState(false);

  // On mount, check sessionStorage — if already unlocked, skip the gate
  useEffect(() => {
    try {
      if (sessionStorage.getItem(UNLOCK_KEY) === "true") {
        setAlreadyUnlocked(true);
        onUnlock();
        setHydrated(true);
        return;
      }
    } catch {
      // sessionStorage may be unavailable in some contexts
    }
    setHydrated(true);
  }, [onUnlock]);

  const handleUnlockClick = () => {
    setIsOpening(true);
    try {
      sessionStorage.setItem(UNLOCK_KEY, "true");
    } catch {
      // ignore
    }
    // Wait for the full exit animation (700ms) before revealing content
    setTimeout(() => {
      onUnlock();
    }, 650);
  };

  // If prop-driven unlock, hide gate immediately
  if (isUnlocked) return null;

  // Once hydrated and sessionStorage confirms unlocked, hide gate
  if (hydrated && alreadyUnlocked) return null;

  // Before hydration: render an opaque black screen to block any flash of
  // the invitation content. This disappears instantly once hydrated.
  if (!hydrated) {
    return <div className="fixed inset-0 z-[9999] bg-black" />;
  }

  const bgImage =
    eventTheme === "emerald"
      ? "/images/backgrounds/walima-arch-backdrop.jpg"
      : "/images/backgrounds/barat-arch-backdrop.jpg";

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden transition-all duration-700 ${
        isOpening ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Background Arch & Floral Image */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt="Royal Wedding Palace Archway"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Hanging Antique Brass Lanterns */}
      <div className="absolute top-0 left-6 sm:left-14 pointer-events-none z-10">
        <HangingLanternSVG className="w-10 sm:w-14 h-24 sm:h-36" />
      </div>
      <div className="absolute top-0 right-6 sm:right-14 pointer-events-none z-10">
        <HangingLanternSVG className="w-10 sm:w-14 h-24 sm:h-36" />
      </div>

      {/* Centered Royal Lock Modal Card - Crisp, No Heavy Shadows, No Pings */}
      <div className="relative z-20 max-w-md w-[90%] mx-auto px-6 py-10 sm:py-12 rounded-3xl bg-black/75 border border-[#D6B56D]/60 text-center text-[#FFF8EB] flex flex-col items-center">
        {/* Corner Flourishes */}
        <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#D6B56D]/70 rounded-tl-lg" />
        <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#D6B56D]/70 rounded-tr-lg" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#D6B56D]/70 rounded-bl-lg" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#D6B56D]/70 rounded-br-lg" />

        {/* Bismillah Calligraphy */}
        <div className="mb-6 transform scale-90 sm:scale-100">
          <BismillahArabic className="text-[#D6B56D]" />
        </div>

        {/* Golden Padlock Icon */}
        <div className="relative my-4 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1b0409] border-2 border-[#D6B56D] flex items-center justify-center">
            {isOpening ? (
              <Unlock className="w-8 h-8 sm:w-10 sm:h-10 text-[#D6B56D]" />
            ) : (
              <Lock className="w-8 h-8 sm:w-10 sm:h-10 text-[#D6B56D]" />
            )}
          </div>
        </div>

        {/* Title & Description Matching the Reference UI */}
        <h2 className="font-serif text-xl sm:text-2xl text-[#FFF8EB] tracking-wide mt-3 mb-1.5 font-medium">
          {title}
        </h2>
        <p className="font-sans text-[11px] sm:text-xs text-[#D6B56D]/90 max-w-xs mb-8 tracking-wider">
          Please click the button below to unlock and view the invitation
        </p>

        {/* Unlock Invitation Gold Button - Flat clean luxury look */}
        <button
          onClick={handleUnlockClick}
          disabled={isOpening}
          className="group relative px-8 py-3 rounded-full bg-[#D6B56D] text-[#1b0409] font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase hover:bg-[#e6c987] active:scale-95 transition-all duration-200 flex items-center gap-2.5"
        >
          {isOpening ? (
            <>
              <Unlock className="w-4 h-4 text-[#1b0409]" />
              <span>Unlocking Card...</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 text-[#1b0409]" />
              <span>Unlock Invitation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
