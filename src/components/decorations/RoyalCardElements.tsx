import React from "react";

// Royal Bismillah Calligraphy SVG - Vector Clean Artwork
export function BismillahArabic({ className = "text-[#D6B56D]" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <span className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-widest leading-relaxed select-none">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </span>
      <div className="flex items-center gap-2 mt-1 opacity-70">
        <div className="w-8 sm:w-12 h-px bg-current" />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.4 7.2L20 8L15.8 12L17 17.6L12 14.8L7 17.6L8.2 12L4 8L9.6 7.2L12 2Z" />
        </svg>
        <div className="w-8 sm:w-12 h-px bg-current" />
      </div>
    </div>
  );
}

// Royal Calligraphic Knot / Flourish Separator
export function RoyalOrnamentDivider({ className = "my-4 text-[#D6B56D]" }: { className?: string }) {
  return (
    <div className={`w-full flex items-center justify-center select-none ${className}`}>
      <div className="h-px flex-1 max-w-[80px] sm:max-w-[140px] bg-gradient-to-r from-transparent to-current opacity-70" />
      <div className="mx-3 flex items-center gap-1.5 opacity-90 scale-90 sm:scale-100">
        <svg width="32" height="16" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 2 10 C 8 2, 14 18, 20 10 C 26 2, 32 18, 38 10"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
          />
          <circle cx="20" cy="10" r="2.5" fill="currentColor" />
          <circle cx="6" cy="10" r="1.5" fill="currentColor" />
          <circle cx="34" cy="10" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <div className="h-px flex-1 max-w-[80px] sm:max-w-[140px] bg-gradient-to-l from-transparent to-current opacity-70" />
    </div>
  );
}

// Antique Golden Lantern SVG (No pulsing ping, clean crisp aesthetic)
export function HangingLanternSVG({ className = "w-8 h-16 text-[#D6B56D]" }: { className?: string }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div className="w-px h-10 sm:h-14 bg-[#D6B56D]/70" />
      <svg viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {/* Cap */}
        <path d="M 12 10 L 28 10 L 25 16 L 15 16 Z" fill="#D6B56D" />
        <circle cx="20" cy="8" r="2" fill="#D6B56D" />
        {/* Glass Chamber */}
        <polygon points="12,16 28,16 25,42 15,42" fill="#FFF8EB" fillOpacity="0.2" stroke="#D6B56D" strokeWidth="1.2" />
        {/* Candle Flame inside without ping */}
        <ellipse cx="20" cy="28" rx="2" ry="4" fill="#FFC745" />
        {/* Base and Tassel */}
        <path d="M 15 42 L 25 42 L 20 48 Z" fill="#D6B56D" />
        <path d="M 20 48 L 20 56" stroke="#D6B56D" strokeWidth="1.2" />
        <circle cx="20" cy="57" r="1.5" fill="#D6B56D" />
      </svg>
    </div>
  );
}

// Barat Horse / Groom Procession Icon
export function BaratHorseIcon({ className = "w-8 h-8 text-[#D6B56D]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
      <path d="M22 18 C24 14, 28 12, 30 14 C32 16, 30 20, 28 22 C26 24, 24 24, 22 22 Z" />
      <path d="M28 22 C32 24, 34 28, 33 34 L26 34 C25 30, 26 26, 28 22 Z" />
      <path d="M12 44 C12 36, 18 30, 26 30 C34 30, 42 34, 48 30 C50 28, 52 24, 52 20 C54 22, 56 26, 56 30 C56 36, 50 42, 44 44 L44 56 L40 56 L40 48 L30 48 L30 56 L26 56 L26 46 C20 48, 16 48, 12 44 Z" />
      <path d="M46 32 C48 28, 52 22, 54 16 C54 14, 50 12, 48 14 C44 16, 40 22, 38 28 Z" />
      <path d="M14 42 C10 46, 8 52, 10 56 C11 52, 13 46, 16 44 Z" />
    </svg>
  );
}

// Walima Dinner Cloche / Banquet Feast Icon
export function WalimaClocheIcon({ className = "w-8 h-8 text-[#D6B56D]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className}>
      <circle cx="32" cy="20" r="3" />
      <path d="M30 23 L34 23 L34 26 L30 26 Z" />
      <path d="M14 40 C14 28, 22 26, 32 26 C42 26, 50 28, 50 40 Z" />
      <rect x="10" y="42" width="44" height="4" rx="2" />
      <path d="M12 43 C8 43, 8 45, 12 45 Z" />
      <path d="M52 43 C56 43, 56 45, 52 45 Z" />
    </svg>
  );
}

// Mosque / Minarets Silhouette Skyline Bottom Border
export function MosqueSkylineSVG({ className = "w-full text-[#D6B56D]" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden opacity-50 ${className}`}>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-14 sm:h-20 fill-current">
        <path d="M0,120 L0,110 Q40,110 50,80 Q55,40 60,80 Q70,110 110,110 L140,110 L145,20 L150,15 L155,20 L160,110 L240,110 Q280,110 300,70 Q320,30 340,70 Q360,110 400,110 L440,110 L445,30 L450,25 L455,30 L460,110 L520,110 Q560,110 600,45 Q640,110 680,110 L740,110 L745,30 L750,25 L755,30 L760,110 L800,110 Q840,110 860,70 Q880,30 900,70 Q920,110 960,110 L1040,110 L1045,20 L1050,15 L1055,20 L1060,110 L1090,110 Q1130,110 1140,80 Q1145,40 1150,80 Q1160,110 1200,110 L1200,120 Z" />
      </svg>
    </div>
  );
}
