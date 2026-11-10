"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useRef,
  useEffect,
  ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";

interface TransitionContextType {
  navigateWithDiagonalSplit: (targetUrl: string) => void;
  prefetchPage: (url: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextType>({
  navigateWithDiagonalSplit: () => {},
  prefetchPage: () => {},
  isTransitioning: false,
});

export const useDiagonalTransition = () => useContext(TransitionContext);

// ──────────────────────────────────────────────────────────────
//  Inject global keyframes once
// ──────────────────────────────────────────────────────────────
function ensureKeyframes() {
  if (typeof document === "undefined") return;
  if (document.getElementById("__wt-keyframes")) return;
  const s = document.createElement("style");
  s.id = "__wt-keyframes";
  s.textContent = `
    @keyframes __wtParticle {
      0%   { transform: translate(0,0) scale(1); opacity: 0.95; }
      60%  { opacity: 0.6; }
      100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
    }
    @keyframes __wtShimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes __wtPulseGlow {
      0%, 100% { box-shadow: 0 0 16px rgba(214,181,109,0.35); }
      50%      { box-shadow: 0 0 32px rgba(214,181,109,0.7), 0 0 48px rgba(214,181,109,0.3); }
    }
    @keyframes __wtPetalDrift {
      0%   { transform: translate(0,0) rotate(0deg) scale(1); opacity: 0.85; }
      50%  { opacity: 0.65; }
      100% { transform: translate(var(--pdx), var(--pdy)) rotate(var(--pr)) scale(0.35); opacity: 0; }
    }
  `;
  document.head.appendChild(s);
}

// ──────────────────────────────────────────────────────────────
//  Color palette helper
// ──────────────────────────────────────────────────────────────
function getPalette(isEmerald: boolean) {
  return {
    bgFrom: isEmerald ? "#022019" : "#1a0408",
    bgVia: isEmerald ? "#093529" : "#2d070f",
    bgTo: isEmerald ? "#041a14" : "#140206",
    gold: "#D6B56D",
    goldLight: "#ffe39f",
    goldDim: "rgba(214,181,109,0.35)",
  };
}

// ──────────────────────────────────────────────────────────────
//  MOBILE: Royal Palace Curtains with Emblem & Particles
// ──────────────────────────────────────────────────────────────
function setupMobileTransition(
  overlay: HTMLDivElement,
  targetThemeEmerald: boolean,
  targetLabelText: string,
  onFinished: () => void,
): () => void {
  const { bgFrom, bgVia, gold, goldLight } = getPalette(targetThemeEmerald);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Left curtain half
  const leftHalf = document.createElement("div");
  Object.assign(leftHalf.style, {
    position: "absolute",
    top: "0",
    left: "0",
    width: "50%",
    height: "100%",
    background: `linear-gradient(to right, ${bgFrom}, ${bgVia})`,
    willChange: "transform, opacity",
    transform: "translate3d(0,0,0)",
    opacity: "1",
    borderRight: `1.5px solid ${gold}`,
    overflow: "hidden",
  });

  // Right curtain half
  const rightHalf = document.createElement("div");
  Object.assign(rightHalf.style, {
    position: "absolute",
    top: "0",
    right: "0",
    width: "50%",
    height: "100%",
    background: `linear-gradient(to left, ${bgFrom}, ${bgVia})`,
    willChange: "transform, opacity",
    transform: "translate3d(0,0,0)",
    opacity: "1",
    borderLeft: `1.5px solid ${gold}`,
    overflow: "hidden",
  });

  // Mughal arch watermark on each half
  [leftHalf, rightHalf].forEach((half) => {
    const archSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    archSvg.setAttribute("viewBox", "0 0 200 400");
    archSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    Object.assign(archSvg.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      opacity: "0.08",
    });
    const arch = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arch.setAttribute("d", "M40 400 L40 150 Q40 40 100 10 Q160 40 160 150 L160 400 Z");
    arch.setAttribute("fill", "none");
    arch.setAttribute("stroke", gold);
    arch.setAttribute("stroke-width", "2");
    archSvg.appendChild(arch);
    half.appendChild(archSvg);
  });

  // Corner filigree on each half
  const addCorner = (el: HTMLElement, pos: string) => {
    const c = document.createElement("div");
    Object.assign(c.style, {
      position: "absolute",
      width: "28px",
      height: "28px",
      pointerEvents: "none",
    });
    if (pos === "tl") {
      c.style.top = "14px"; c.style.left = "14px";
      c.style.borderTop = `2px solid ${gold}50`; c.style.borderLeft = `2px solid ${gold}50`;
      c.style.borderRadius = "8px 0 0 0";
    } else if (pos === "tr") {
      c.style.top = "14px"; c.style.right = "14px";
      c.style.borderTop = `2px solid ${gold}50`; c.style.borderRight = `2px solid ${gold}50`;
      c.style.borderRadius = "0 8px 0 0";
    } else if (pos === "bl") {
      c.style.bottom = "14px"; c.style.left = "14px";
      c.style.borderBottom = `2px solid ${gold}50`; c.style.borderLeft = `2px solid ${gold}50`;
      c.style.borderRadius = "0 0 0 8px";
    } else {
      c.style.bottom = "14px"; c.style.right = "14px";
      c.style.borderBottom = `2px solid ${gold}50`; c.style.borderRight = `2px solid ${gold}50`;
      c.style.borderRadius = "0 0 8px 0";
    }
    el.appendChild(c);
  };
  addCorner(leftHalf, "tl"); addCorner(leftHalf, "bl");
  addCorner(rightHalf, "tr"); addCorner(rightHalf, "br");

  // Center vertical gold line
  const centerLine = document.createElement("div");
  Object.assign(centerLine.style, {
    position: "absolute",
    top: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "3px",
    height: "100%",
    background: `linear-gradient(to bottom, transparent, ${gold}, ${goldLight}, ${gold}, transparent)`,
    opacity: "0.85",
    zIndex: "10",
    transition: "opacity 0.28s ease",
  });

  // Center royal emblem
  const emblem = document.createElement("div");
  Object.assign(emblem.style, {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "20",
    textAlign: "center",
    opacity: "1",
    transition: "opacity 0.35s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
  });

  const emblemCircle = document.createElement("div");
  Object.assign(emblemCircle.style, {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    border: `2px solid ${gold}`,
    background: `${bgFrom}f5`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    animation: "__wtPulseGlow 1.8s ease-in-out infinite",
  });

  const emblemText = document.createElement("span");
  Object.assign(emblemText.style, {
    fontFamily: "var(--font-playfair), Georgia, serif",
    color: goldLight,
    fontSize: "15px",
    fontWeight: "700",
    letterSpacing: "1px",
    whiteSpace: "nowrap",
  });
  emblemText.textContent = "A & M";
  emblemCircle.appendChild(emblemText);
  emblem.appendChild(emblemCircle);

  // Destination Ceremony Label
  const eventLabel = document.createElement("p");
  Object.assign(eventLabel.style, {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontStyle: "italic",
    color: goldLight,
    fontSize: "12px",
    letterSpacing: "2.5px",
    marginTop: "10px",
    opacity: "0.9",
    whiteSpace: "nowrap",
  });
  eventLabel.textContent = targetLabelText;
  emblem.appendChild(eventLabel);

  // Floating rose petals
  const petalContainer = document.createElement("div");
  Object.assign(petalContainer.style, {
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "15",
  });

  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("div");
    const size = 6 + Math.random() * 8;
    const startX = vw * 0.35 + Math.random() * vw * 0.3;
    const startY = vh * 0.25 + Math.random() * vh * 0.5;
    const dx = (Math.random() - 0.5) * vw * 0.7;
    const dy = (Math.random() - 0.5) * vh * 0.6;
    const rot = (Math.random() - 0.5) * 360;
    const color = Math.random() > 0.45 ? gold : (targetThemeEmerald ? "#4ea382" : "#9e2844");
    Object.assign(petal.style, {
      position: "absolute",
      left: `${startX}px`,
      top: `${startY}px`,
      width: `${size}px`,
      height: `${size * 1.35}px`,
      borderRadius: "50% 50% 50% 0",
      background: color,
      opacity: "0",
      "--pdx": `${dx}px`,
      "--pdy": `${dy}px`,
      "--pr": `${rot}deg`,
      animation: `__wtPetalDrift ${0.7 + Math.random() * 0.5}s ease-out ${0.1 + Math.random() * 0.2}s forwards`,
      pointerEvents: "none",
    } as Record<string, string>);
    petalContainer.appendChild(petal);
  }

  // Gold sparkle dust along center line
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement("div");
    const sz = 2.5 + Math.random() * 3;
    const sy = (i / 12) * vh;
    const dx = (Math.random() - 0.5) * 70;
    const dy = (Math.random() - 0.5) * 50;
    Object.assign(spark.style, {
      position: "absolute",
      left: `${vw / 2}px`,
      top: `${sy}px`,
      width: `${sz}px`,
      height: `${sz}px`,
      borderRadius: "50%",
      background: goldLight,
      boxShadow: `0 0 ${sz + 3}px ${gold}`,
      opacity: "0",
      "--dx": `${dx}px`,
      "--dy": `${dy}px`,
      animation: `__wtParticle ${0.55 + Math.random() * 0.4}s ease-out ${0.1 + Math.random() * 0.15}s forwards`,
      pointerEvents: "none",
    } as Record<string, string>);
    petalContainer.appendChild(spark);
  }

  overlay.appendChild(leftHalf);
  overlay.appendChild(rightHalf);
  overlay.appendChild(centerLine);
  overlay.appendChild(emblem);
  overlay.appendChild(petalContainer);
  document.body.appendChild(overlay);

  // Return the executeSplit function (called when the destination route is ready!)
  return function executeSplit() {
    centerLine.style.opacity = "0";
    emblem.style.opacity = "0";
    emblem.style.transform = "translate(-50%, -50%) scale(1.18)";

    const dur = "0.75s";
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const css = `transform ${dur} ${ease}, opacity ${dur} ease`;
    leftHalf.style.transition = css;
    rightHalf.style.transition = css;

    void leftHalf.offsetHeight;

    leftHalf.style.transform = "translate3d(-105%, 0, 0) scale(0.96)";
    leftHalf.style.opacity = "0";
    rightHalf.style.transform = "translate3d(105%, 0, 0) scale(0.96)";
    rightHalf.style.opacity = "0";

    let cleanedUp = false;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (cleanupTimer) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      onFinished();
    };

    leftHalf.addEventListener("transitionend", function h(e) {
      if (e.propertyName === "transform") {
        leftHalf.removeEventListener("transitionend", h);
        cleanup();
      }
    });

    cleanupTimer = setTimeout(cleanup, 1200);
  };
}

// ──────────────────────────────────────────────────────────────
//  DESKTOP: Diagonal Split & Reveal
// ──────────────────────────────────────────────────────────────
function setupDesktopTransition(
  overlay: HTMLDivElement,
  targetThemeEmerald: boolean,
  targetLabelText: string,
  onFinished: () => void,
): () => void {
  const { bgFrom, bgVia, bgTo, gold, goldLight, goldDim } = getPalette(targetThemeEmerald);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const makeHalf = (clipPath: string, gradDir: string, corner: "tl" | "br") => {
    const el = document.createElement("div");
    Object.assign(el.style, {
      position: "absolute", inset: "0", width: "100%", height: "100%",
      clipPath, willChange: "transform, opacity",
      transform: "translate3d(0,0,0)", opacity: "1",
      background: `linear-gradient(${gradDir}, ${bgFrom}, ${bgVia}, ${bgTo})`,
    });

    // Arch silhouette
    const archSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    archSvg.setAttribute("viewBox", "0 0 400 500");
    archSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    Object.assign(archSvg.style, { position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.07" });
    const ap = document.createElementNS("http://www.w3.org/2000/svg", "path");
    ap.setAttribute("d", "M80 500 L80 200 Q80 80 200 30 Q320 80 320 200 L320 500 Z");
    ap.setAttribute("fill", "none"); ap.setAttribute("stroke", gold); ap.setAttribute("stroke-width", "3");
    archSvg.appendChild(ap);
    el.appendChild(archSvg);

    // Corner filigree
    const mkC = (t: string, l: string, r: string, b: string, sides: string, rad: string, sz: string) => {
      const c = document.createElement("div");
      Object.assign(c.style, { position: "absolute", top: t, left: l, right: r, bottom: b, width: sz, height: sz, pointerEvents: "none" });
      sides.split(",").forEach(s => {
        const sd = s.trim();
        if (sd === "top") c.style.borderTop = `2px solid ${goldDim}`;
        if (sd === "left") c.style.borderLeft = `2px solid ${goldDim}`;
        if (sd === "bottom") c.style.borderBottom = `2px solid ${goldDim}`;
        if (sd === "right") c.style.borderRight = `2px solid ${goldDim}`;
      });
      c.style.borderRadius = rad;
      return c;
    };
    if (corner === "tl") {
      el.appendChild(mkC("16px", "16px", "auto", "auto", "top,left", "12px 0 0 0", "56px"));
      el.appendChild(mkC("24px", "24px", "auto", "auto", "top,left", "6px 0 0 0", "36px"));
    } else {
      el.appendChild(mkC("auto", "auto", "16px", "16px", "bottom,right", "0 0 12px 0", "56px"));
      el.appendChild(mkC("auto", "auto", "24px", "24px", "bottom,right", "0 0 6px 0", "36px"));
    }

    // Shimmer effect
    const shim = document.createElement("div");
    Object.assign(shim.style, {
      position: "absolute", inset: "0", clipPath, pointerEvents: "none",
      background: `linear-gradient(90deg, transparent 40%, ${goldLight} 50%, transparent 60%)`,
      backgroundSize: "200% 100%", animation: "__wtShimmer 1.5s ease-in-out infinite",
      opacity: "0.15", mixBlendMode: "screen",
    });
    el.appendChild(shim);

    // Destination text
    const lbl = document.createElement("div");
    Object.assign(lbl.style, { position: "absolute", pointerEvents: "none", opacity: "0.65", textAlign: "center" });
    if (corner === "tl") { lbl.style.top = "22%"; lbl.style.left = "18%"; }
    else { lbl.style.bottom = "22%"; lbl.style.right = "18%"; }
    const lt = document.createElement("p");
    Object.assign(lt.style, { fontFamily: "var(--font-playfair), Georgia, serif", fontStyle: "italic", fontSize: "26px", color: goldLight, letterSpacing: "3px", margin: "0" });
    lt.textContent = corner === "tl" ? targetLabelText : "Ayesha & Muhammad";
    lbl.appendChild(lt);
    const ll = document.createElement("div");
    Object.assign(ll.style, { width: "64px", height: "1px", background: gold, margin: "6px auto 0", opacity: "0.5" });
    lbl.appendChild(ll);
    el.appendChild(lbl);

    return el;
  };

  const halfA = makeHalf("polygon(0 0, 100% 0, 0 100%)", "to bottom right", "tl");
  const halfB = makeHalf("polygon(100% 0, 100% 100%, 0 100%)", "to top left", "br");

  // Cutting line SVG
  const svgNS = "http://www.w3.org/2000/svg";
  const svgWrap = document.createElement("div");
  Object.assign(svgWrap.style, { position: "absolute", inset: "0", pointerEvents: "none", opacity: "1", transition: "opacity 0.3s ease" });
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none");
  svg.style.width = "100%"; svg.style.height = "100%";

  const defs = document.createElementNS(svgNS, "defs");
  const filt = document.createElementNS(svgNS, "filter");
  filt.setAttribute("id", "__wtGlowD"); filt.setAttribute("x", "-50%"); filt.setAttribute("y", "-50%"); filt.setAttribute("width", "200%"); filt.setAttribute("height", "200%");
  const bl = document.createElementNS(svgNS, "feGaussianBlur"); bl.setAttribute("stdDeviation", "1.5"); bl.setAttribute("result", "g"); filt.appendChild(bl);
  const mg = document.createElementNS(svgNS, "feMerge");
  const mn1 = document.createElementNS(svgNS, "feMergeNode"); mn1.setAttribute("in", "g"); mg.appendChild(mn1);
  const mn2 = document.createElementNS(svgNS, "feMergeNode"); mn2.setAttribute("in", "SourceGraphic"); mg.appendChild(mn2);
  filt.appendChild(mg); defs.appendChild(filt); svg.appendChild(defs);

  const mkLine = (sw: string, color: string, filter?: string) => {
    const l = document.createElementNS(svgNS, "line");
    l.setAttribute("x1", "0"); l.setAttribute("y1", "100"); l.setAttribute("x2", "100"); l.setAttribute("y2", "0");
    l.setAttribute("stroke", color); l.setAttribute("stroke-width", sw);
    l.setAttribute("stroke-dasharray", "142"); l.setAttribute("stroke-dashoffset", "142");
    l.style.transition = "stroke-dashoffset 0.35s ease-out";
    if (filter) { l.setAttribute("filter", filter); l.style.opacity = "0.7"; }
    return l;
  };
  const glowL = mkLine("3.5", gold, "url(#__wtGlowD)");
  const sharpL = mkLine("1.2", goldLight);
  svg.appendChild(glowL); svg.appendChild(sharpL);
  svgWrap.appendChild(svg);

  // Particles
  const pc = document.createElement("div");
  Object.assign(pc.style, { position: "absolute", inset: "0", pointerEvents: "none", overflow: "hidden" });
  for (let i = 0; i < 22; i++) {
    const t = (i + 0.5) / 22;
    const p = document.createElement("div");
    const sz = 2.5 + Math.random() * 4;
    const dx = (Math.random() - 0.5) * 90;
    const dy = (Math.random() - 0.5) * 90;
    Object.assign(p.style, {
      position: "absolute", left: `${t * vw}px`, top: `${(1 - t) * vh}px`,
      width: `${sz}px`, height: `${sz}px`, borderRadius: "50%",
      background: Math.random() > 0.4 ? gold : goldLight,
      boxShadow: `0 0 ${sz + 2}px ${gold}`, opacity: "0",
      "--dx": `${dx}px`, "--dy": `${dy}px`,
      animation: `__wtParticle ${0.6 + Math.random() * 0.5}s ease-out ${0.15 + Math.random() * 0.2}s forwards`,
    } as Record<string, string>);
    pc.appendChild(p);
  }

  overlay.appendChild(halfA); overlay.appendChild(halfB); overlay.appendChild(svgWrap); overlay.appendChild(pc);
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    glowL.setAttribute("stroke-dashoffset", "0");
    sharpL.setAttribute("stroke-dashoffset", "0");
  });

  // Return the executeSplit function
  return function executeSplit() {
    svgWrap.style.opacity = "0";
    const css = "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease";
    halfA.style.transition = css; halfB.style.transition = css;
    void halfA.offsetHeight;

    halfA.style.transform = "translate3d(-105%, -105%, 0) scale(0.92) rotateZ(-2deg)";
    halfA.style.opacity = "0";
    halfB.style.transform = "translate3d(105%, 105%, 0) scale(0.92) rotateZ(2deg)";
    halfB.style.opacity = "0";

    let cleanedUp = false;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      if (cleanupTimer) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      onFinished();
    };

    halfA.addEventListener("transitionend", function h(e) {
      if (e.propertyName === "transform") {
        halfA.removeEventListener("transitionend", h);
        cleanup();
      }
    });

    cleanupTimer = setTimeout(cleanup, 1400);
  };
}

// ══════════════════════════════════════════════════════════════
//  PROVIDER WITH PRELOAD & ROUTE-SYNCED SPLIT
// ══════════════════════════════════════════════════════════════
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const isTransitioningRef = useRef(false);
  const pendingTargetRef = useRef<string | null>(null);
  const minTimeReachedRef = useRef(false);
  const routeReadyRef = useRef(false);
  const executeSplitRef = useRef<(() => void) | null>(null);
  const activeOverlayRef = useRef<HTMLDivElement | null>(null);
  const activeTimersRef = useRef<Set<number>>(new Set());

  const clearAllTimers = useCallback(() => {
    activeTimersRef.current.forEach((id) => clearTimeout(id));
    activeTimersRef.current.clear();
  }, []);

  const safeTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      activeTimersRef.current.delete(id);
      fn();
    }, ms);
    activeTimersRef.current.add(id);
    return id;
  }, []);

  const removeAllOverlays = useCallback(() => {
    if (typeof document === "undefined") return;
    const existing = document.querySelectorAll("[data-wedding-overlay]");
    existing.forEach((el) => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    activeOverlayRef.current = null;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimers();
      removeAllOverlays();
    };
  }, [clearAllTimers, removeAllOverlays]);

  // 1. Eagerly preload all pages and backdrop images on mount
  useEffect(() => {
    try {
      router.prefetch("/");
      router.prefetch("/barat");
      router.prefetch("/walima");
    } catch {}

    if (typeof window !== "undefined") {
      const bgImages = [
        "/images/backgrounds/barat-arch-backdrop.jpg",
        "/images/backgrounds/walima-arch-backdrop.jpg",
      ];
      bgImages.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    }
  }, [router]);

  // Helper for components to prefetch on hover or touch
  const prefetchPage = useCallback(
    (url: string) => {
      try {
        router.prefetch(url);
      } catch {}
    },
    [router],
  );

  // Trigger the split ONLY when both minimum display time has elapsed AND route is mounted!
  const attemptReveal = useCallback(() => {
    if (routeReadyRef.current && minTimeReachedRef.current && executeSplitRef.current) {
      const doSplit = executeSplitRef.current;
      executeSplitRef.current = null;
      pendingTargetRef.current = null;
      doSplit();
    }
  }, []);

  // Watch Next.js pathname changes to confirm the new page has rendered underneath
  useEffect(() => {
    if (!pendingTargetRef.current) return;

    const normalizedPending = pendingTargetRef.current.replace(/\/$/, "");
    const normalizedCurrent = (pathname || "").replace(/\/$/, "");

    if (normalizedCurrent === normalizedPending || (normalizedPending === "" && normalizedCurrent === "")) {
      routeReadyRef.current = true;
      attemptReveal();
    }
  }, [pathname, attemptReveal]);

  const navigateWithDiagonalSplit = useCallback(
    (targetUrl: string) => {
      const targetPath = targetUrl.split(/[?#]/)[0];
      const normalizedTarget = targetPath.replace(/\/$/, "");
      const normalizedCurrent = (pathname || "").replace(/\/$/, "");
      const normalizedPending = (pendingTargetRef.current || "").replace(/\/$/, "");

      // If already on the requested page and no pending transition:
      if (normalizedTarget === normalizedCurrent && !pendingTargetRef.current) return;

      // If user clicks the exact same target that is already actively pending, ignore duplicate click
      if (pendingTargetRef.current && normalizedTarget === normalizedPending) {
        return;
      }

      // If a transition was in flight to a DIFFERENT target or finishing, clear previous state cleanly!
      clearAllTimers();
      removeAllOverlays();

      isTransitioningRef.current = true;
      pendingTargetRef.current = targetPath;
      routeReadyRef.current = normalizedCurrent === normalizedTarget;
      minTimeReachedRef.current = false;
      executeSplitRef.current = null;

      ensureKeyframes();

      // Immediately prefetch target route
      try {
        router.prefetch(targetUrl);
      } catch {}

      const isMobile = window.innerWidth < 640;
      const isWalima = targetUrl.includes("walima");
      const isBarat = targetUrl.includes("barat");
      const targetThemeEmerald = isWalima;
      const targetLabelText = isWalima
        ? "The Walima Ceremony"
        : isBarat
        ? "The Royal Barat"
        : "Royal Wedding Suite";

      const overlay = document.createElement("div");
      overlay.setAttribute("data-wedding-overlay", "true");
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "99999",
        pointerEvents: "none",
        overflow: "hidden",
        userSelect: "none",
      });
      activeOverlayRef.current = overlay;

      const onFinished = () => {
        if (activeOverlayRef.current === overlay) {
          activeOverlayRef.current = null;
          isTransitioningRef.current = false;
          pendingTargetRef.current = null;
          executeSplitRef.current = null;
        }
      };

      // Setup the appropriate transition animation
      let executeSplitFn: () => void;
      if (isMobile) {
        executeSplitFn = setupMobileTransition(overlay, targetThemeEmerald, targetLabelText, onFinished);
      } else {
        executeSplitFn = setupDesktopTransition(overlay, targetThemeEmerald, targetLabelText, onFinished);
      }
      executeSplitRef.current = executeSplitFn;

      // Navigate with Next.js router while overlay is present
      router.push(targetUrl);

      // Minimum time before opening (so user perceives the elegant gold emblem & petals)
      const minDuration = isMobile ? 320 : 360;
      safeTimeout(() => {
        minTimeReachedRef.current = true;
        attemptReveal();
      }, minDuration);

      // Safety fallback timeout: if route event takes long or was already matched, reveal
      safeTimeout(() => {
        if (executeSplitRef.current) {
          routeReadyRef.current = true;
          minTimeReachedRef.current = true;
          attemptReveal();
        }
      }, 1500);

      // Hard safety timeout: guarantee this overlay is never left orphaned in the DOM
      safeTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        onFinished();
      }, 2500);
    },
    [router, pathname, attemptReveal, clearAllTimers, removeAllOverlays, safeTimeout],
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateWithDiagonalSplit,
        prefetchPage,
        isTransitioning: isTransitioningRef.current,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}
