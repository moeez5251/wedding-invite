"use client";

import React, { createContext, useContext, useState, useRef, ReactNode } from "react";
import { useRouter } from "next/navigation";
import html2canvas from "html2canvas";

interface TransitionContextType {
  navigateWithDiagonalSplit: (targetUrl: string) => Promise<void>;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextType>({
  navigateWithDiagonalSplit: async () => {},
  isTransitioning: false,
});

export const useDiagonalTransition = () => useContext(TransitionContext);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [splitStage, setSplitStage] = useState<"idle" | "drawing-line" | "splitting" | "revealing" | "done">("idle");
  const [activeTheme, setActiveTheme] = useState<"crimson" | "emerald">("crimson");
  const isNavigatingRef = useRef(false);

  const navigateWithDiagonalSplit = async (targetUrl: string) => {
    if (isNavigatingRef.current) return;
    isNavigatingRef.current = true;

    // Detect theme of current screen
    const isEmerald = window.location.pathname.includes("walima");
    setActiveTheme(isEmerald ? "emerald" : "crimson");

    setIsTransitioning(true);
    setSplitStage("drawing-line");

    // Stage 1: Draw gold cutting line (250ms)
    setTimeout(() => {
      // Stage 2: Trigger Next.js route navigation & begin separation
      router.push(targetUrl);
      setSplitStage("splitting");

      // Stage 3 & 4: Separation in flight & reveal destination
      setTimeout(() => {
        setSplitStage("revealing");

        // Stage 5: Finish & clean up
        setTimeout(() => {
          setSplitStage("done");
          setIsTransitioning(false);
          isNavigatingRef.current = false;
        }, 450);
      }, 700);
    }, 280);
  };

  return (
    <TransitionContext.Provider value={{ navigateWithDiagonalSplit, isTransitioning }}>
      {children}

      {/* DIAGONAL SPLIT SCREEN TRANSITION OVERLAY */}
      {isTransitioning && (
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none">
          {/* TOP-LEFT DIAGONAL HALF */}
          <div
            className="absolute inset-0 w-full h-full will-change-transform"
            style={{
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
              transition:
                splitStage === "splitting" || splitStage === "revealing"
                  ? "transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease"
                  : "none",
              transform:
                splitStage === "splitting" || splitStage === "revealing" || splitStage === "done"
                  ? "translate3d(-105%, -105%, 0) scale(0.96) rotateZ(-1deg)"
                  : "translate3d(0, 0, 0)",
              opacity: splitStage === "revealing" || splitStage === "done" ? 0 : 1,
            }}
          >
            {/* Themed Mughal Invitation Panel Surface */}
            <div
              className={`w-full h-full relative border-b-2 border-[#D6B56D] ${
                activeTheme === "emerald"
                  ? "bg-gradient-to-br from-[#022019] via-[#093529] to-[#041a14]"
                  : "bg-gradient-to-br from-[#1a0408] via-[#2d070f] to-[#140206]"
              }`}
            >
              {/* Palace Arch Motif Texture */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#D6B56D_1px,transparent_1px)] [background-size:24px_24px]" />
              
              {/* Corner Ornamental Accents */}
              <div className="absolute top-6 left-6 w-20 h-20 border-t-2 border-l-2 border-[#D6B56D]/70 rounded-tl-2xl pointer-events-none" />
              <div className="absolute top-8 left-8 w-14 h-14 border-t border-l border-[#D6B56D]/40 pointer-events-none" />

              {/* Gold Filigree Ribbon */}
              <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 text-center opacity-70">
                <p className="font-serif italic text-xl sm:text-3xl text-[#ffe39f] tracking-widest">
                  {activeTheme === "emerald" ? "The Walima Ceremony" : "The Royal Barat"}
                </p>
                <div className="w-24 h-0.5 bg-[#D6B56D] mx-auto mt-2 opacity-60" />
              </div>
            </div>
          </div>

          {/* BOTTOM-RIGHT DIAGONAL HALF */}
          <div
            className="absolute inset-0 w-full h-full will-change-transform"
            style={{
              clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
              transition:
                splitStage === "splitting" || splitStage === "revealing"
                  ? "transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease"
                  : "none",
              transform:
                splitStage === "splitting" || splitStage === "revealing" || splitStage === "done"
                  ? "translate3d(105%, 105%, 0) scale(0.96) rotateZ(-1deg)"
                  : "translate3d(0, 0, 0)",
              opacity: splitStage === "revealing" || splitStage === "done" ? 0 : 1,
            }}
          >
            {/* Themed Mughal Invitation Panel Surface */}
            <div
              className={`w-full h-full relative border-t-2 border-[#D6B56D] ${
                activeTheme === "emerald"
                  ? "bg-gradient-to-tl from-[#022019] via-[#093529] to-[#041a14]"
                  : "bg-gradient-to-tl from-[#1a0408] via-[#2d070f] to-[#140206]"
              }`}
            >
              {/* Palace Arch Motif Texture */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_70%_70%,#D6B56D_1px,transparent_1px)] [background-size:24px_24px]" />
              
              {/* Corner Ornamental Accents */}
              <div className="absolute bottom-6 right-6 w-20 h-20 border-b-2 border-r-2 border-[#D6B56D]/70 rounded-br-2xl pointer-events-none" />
              <div className="absolute bottom-8 right-8 w-14 h-14 border-b border-r border-[#D6B56D]/40 pointer-events-none" />

              {/* Gold Filigree Emblem */}
              <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 text-center opacity-70">
                <p className="font-serif italic text-xl sm:text-3xl text-[#ffe39f] tracking-widest">
                  Ayesha &amp; Muhammad
                </p>
                <div className="w-24 h-0.5 bg-[#D6B56D] mx-auto mt-2 opacity-60" />
              </div>
            </div>
          </div>

          {/* CINEMATIC GOLD CUTTING LINE */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: splitStage === "drawing-line" ? 1 : 0,
              transition: "opacity 0.22s ease",
            }}
          >
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <line
                x1="0"
                y1="100"
                x2="100"
                y2="0"
                stroke="#D6B56D"
                strokeWidth="1.2"
                strokeDasharray="142"
                strokeDashoffset={splitStage === "drawing-line" ? "0" : "142"}
                className="transition-all duration-250 ease-out"
              />
            </svg>
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
