"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

interface TransitionContextType {
  navigateWithDiagonalSplit: (targetUrl: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextType>({
  navigateWithDiagonalSplit: () => {},
  isTransitioning: false,
});

export const useDiagonalTransition = () => useContext(TransitionContext);

// ──────────────────────────────────────────────────────────────
//  Inject global keyframes (once per page load)
// ──────────────────────────────────────────────────────────────
function ensureKeyframes() {
  if (document.getElementById("__wt-keyframes")) return;
  const s = document.createElement("style");
  s.id = "__wt-keyframes";
  s.textContent = `
    @keyframes __wtParticle {
      0%   { transform: translate(0,0) scale(1); opacity: 0.9; }
      60%  { opacity: 0.5; }
      100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
    }
    @keyframes __wtShimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes __wtRingSpin {
      0%   { transform: translate(-50%, -50%) rotate(0deg); }
      100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
    @keyframes __wtPetalDrift {
      0%   { transform: translate(0,0) rotate(0deg) scale(1); opacity: 0.8; }
      50%  { opacity: 0.6; }
      100% { transform: translate(var(--pdx), var(--pdy)) rotate(var(--pr)) scale(0.3); opacity: 0; }
    }
  `;
  document.head.appendChild(s);
}

// ──────────────────────────────────────────────────────────────
//  Common palette helper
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
//  MOBILE: Royal Golden Curtain Reveal
//  Two vertical halves part like palace curtains with a gold
//  center line, floating rose petals, and shimmer particles.
// ──────────────────────────────────────────────────────────────
function buildMobileTransition(
  overlay: HTMLDivElement,
  isEmerald: boolean,
  router: ReturnType<typeof useRouter>,
  targetUrl: string,
  onDone: () => void,
) {
  const { bgFrom, bgVia, bgTo, gold, goldLight } = getPalette(isEmerald);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // ── Left curtain half ──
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

  // ── Right curtain half ──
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

  // ── Mughal arch silhouette on each half ──
  [leftHalf, rightHalf].forEach((half) => {
    const archSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    archSvg.setAttribute("viewBox", "0 0 200 400");
    archSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    Object.assign(archSvg.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      opacity: "0.07",
    });
    const arch = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arch.setAttribute("d", "M40 400 L40 150 Q40 40 100 10 Q160 40 160 150 L160 400 Z");
    arch.setAttribute("fill", "none");
    arch.setAttribute("stroke", gold);
    arch.setAttribute("stroke-width", "2");
    archSvg.appendChild(arch);
    half.appendChild(archSvg);
  });

  // ── Corner filigree on each half ──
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
      c.style.borderTop = `2px solid ${gold}40`; c.style.borderLeft = `2px solid ${gold}40`;
      c.style.borderRadius = "8px 0 0 0";
    } else if (pos === "tr") {
      c.style.top = "14px"; c.style.right = "14px";
      c.style.borderTop = `2px solid ${gold}40`; c.style.borderRight = `2px solid ${gold}40`;
      c.style.borderRadius = "0 8px 0 0";
    } else if (pos === "bl") {
      c.style.bottom = "14px"; c.style.left = "14px";
      c.style.borderBottom = `2px solid ${gold}40`; c.style.borderLeft = `2px solid ${gold}40`;
      c.style.borderRadius = "0 0 0 8px";
    } else {
      c.style.bottom = "14px"; c.style.right = "14px";
      c.style.borderBottom = `2px solid ${gold}40`; c.style.borderRight = `2px solid ${gold}40`;
      c.style.borderRadius = "0 0 8px 0";
    }
    el.appendChild(c);
  };
  addCorner(leftHalf, "tl"); addCorner(leftHalf, "bl");
  addCorner(rightHalf, "tr"); addCorner(rightHalf, "br");

  // ── Center gold ornament line (vertical) ──
  const centerLine = document.createElement("div");
  Object.assign(centerLine.style, {
    position: "absolute",
    top: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "3px",
    height: "100%",
    background: `linear-gradient(to bottom, transparent, ${gold}, ${goldLight}, ${gold}, transparent)`,
    opacity: "0.7",
    zIndex: "10",
    transition: "opacity 0.3s ease",
  });

  // ── Center monogram emblem ──
  const emblem = document.createElement("div");
  Object.assign(emblem.style, {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "20",
    textAlign: "center",
    opacity: "0.8",
    transition: "opacity 0.4s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
  });
  const emblemCircle = document.createElement("div");
  Object.assign(emblemCircle.style, {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    border: `2px solid ${gold}`,
    background: `${bgFrom}ee`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    boxShadow: `0 0 20px ${gold}30`,
  });
  const emblemText = document.createElement("span");
  Object.assign(emblemText.style, {
    fontFamily: "var(--font-playfair), Georgia, serif",
    color: goldLight,
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "1px",
  });
  emblemText.textContent = "A & M";
  emblemCircle.appendChild(emblemText);
  emblem.appendChild(emblemCircle);

  // Event label below emblem
  const eventLabel = document.createElement("p");
  Object.assign(eventLabel.style, {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontStyle: "italic",
    color: goldLight,
    fontSize: "11px",
    letterSpacing: "2px",
    marginTop: "8px",
    opacity: "0.7",
  });
  eventLabel.textContent = isEmerald ? "The Walima" : "The Barat";
  emblem.appendChild(eventLabel);

  // ── Floating rose petal particles ──
  const petalContainer = document.createElement("div");
  Object.assign(petalContainer.style, {
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "15",
  });

  for (let i = 0; i < 16; i++) {
    const petal = document.createElement("div");
    const size = 6 + Math.random() * 8;
    const startX = vw * 0.4 + Math.random() * vw * 0.2;
    const startY = vh * 0.3 + Math.random() * vh * 0.4;
    const dx = (Math.random() - 0.5) * vw * 0.6;
    const dy = (Math.random() - 0.5) * vh * 0.5;
    const rot = (Math.random() - 0.5) * 360;
    const color = Math.random() > 0.5 ? gold : (isEmerald ? "#4a9e7e" : "#a03050");
    Object.assign(petal.style, {
      position: "absolute",
      left: `${startX}px`,
      top: `${startY}px`,
      width: `${size}px`,
      height: `${size * 1.4}px`,
      borderRadius: "50% 50% 50% 0",
      background: color,
      opacity: "0",
      "--pdx": `${dx}px`,
      "--pdy": `${dy}px`,
      "--pr": `${rot}deg`,
      animation: `__wtPetalDrift ${0.7 + Math.random() * 0.5}s ease-out ${0.25 + Math.random() * 0.2}s forwards`,
      pointerEvents: "none",
    } as Record<string, string>);
    petalContainer.appendChild(petal);
  }

  // ── Gold sparkle particles along center ──
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement("div");
    const sz = 2 + Math.random() * 3;
    const sy = (i / 10) * vh;
    const dx = (Math.random() - 0.5) * 60;
    const dy = (Math.random() - 0.5) * 40;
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
      animation: `__wtParticle ${0.5 + Math.random() * 0.4}s ease-out ${0.2 + Math.random() * 0.15}s forwards`,
      pointerEvents: "none",
    } as Record<string, string>);
    petalContainer.appendChild(spark);
  }

  // ── Assemble ──
  overlay.appendChild(leftHalf);
  overlay.appendChild(rightHalf);
  overlay.appendChild(centerLine);
  overlay.appendChild(emblem);
  overlay.appendChild(petalContainer);
  document.body.appendChild(overlay);

  // ── ANIMATION TIMELINE ──

  // Stage 1: Show curtains + emblem (brief hold ~300ms)
  requestAnimationFrame(() => {
    // Everything is visible, petals start animating via CSS
  });

  // Stage 2: Part the curtains + navigate (at 320ms)
  setTimeout(() => {
    router.push(targetUrl);

    // Fade center elements
    centerLine.style.opacity = "0";
    emblem.style.opacity = "0";
    emblem.style.transform = "translate(-50%, -50%) scale(1.3)";

    // Curtain animation
    const dur = "0.7s";
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const css = `transform ${dur} ${ease}, opacity ${dur} ease`;
    leftHalf.style.transition = css;
    rightHalf.style.transition = css;

    void leftHalf.offsetHeight;

    leftHalf.style.transform = "translate3d(-105%, 0, 0) scale(0.95)";
    leftHalf.style.opacity = "0";
    rightHalf.style.transform = "translate3d(105%, 0, 0) scale(0.95)";
    rightHalf.style.opacity = "0";

    // Cleanup
    const cleanup = () => {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      onDone();
    };
    leftHalf.addEventListener("transitionend", function h(e) {
      if (e.propertyName === "transform") { leftHalf.removeEventListener("transitionend", h); cleanup(); }
    });
    setTimeout(cleanup, 1200);
  }, 320);
}

// ──────────────────────────────────────────────────────────────
//  DESKTOP: Diagonal Split & Reveal (existing, polished)
// ──────────────────────────────────────────────────────────────
function buildDesktopTransition(
  overlay: HTMLDivElement,
  isEmerald: boolean,
  router: ReturnType<typeof useRouter>,
  targetUrl: string,
  onDone: () => void,
) {
  const { bgFrom, bgVia, bgTo, gold, goldLight, goldDim } = getPalette(isEmerald);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // ── Helper: create diagonal half ──
  const makeHalf = (clipPath: string, gradDir: string, corner: "tl" | "br") => {
    const el = document.createElement("div");
    Object.assign(el.style, {
      position: "absolute", inset: "0", width: "100%", height: "100%",
      clipPath, willChange: "transform, opacity",
      transform: "translate3d(0,0,0)", opacity: "1",
      background: `linear-gradient(${gradDir}, ${bgFrom}, ${bgVia}, ${bgTo})`,
    });

    // Mughal arch
    const archSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    archSvg.setAttribute("viewBox", "0 0 400 500");
    archSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    Object.assign(archSvg.style, { position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.06" });
    const ap = document.createElementNS("http://www.w3.org/2000/svg", "path");
    ap.setAttribute("d", "M80 500 L80 200 Q80 80 200 30 Q320 80 320 200 L320 500 Z");
    ap.setAttribute("fill", "none"); ap.setAttribute("stroke", gold); ap.setAttribute("stroke-width", "3");
    archSvg.appendChild(ap);
    const ap2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    ap2.setAttribute("d", "M110 500 L110 220 Q110 110 200 65 Q290 110 290 220 L290 500 Z");
    ap2.setAttribute("fill", "none"); ap2.setAttribute("stroke", gold); ap2.setAttribute("stroke-width", "1.5");
    archSvg.appendChild(ap2);
    el.appendChild(archSvg);

    // Corner ornaments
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

    // Shimmer
    const shim = document.createElement("div");
    Object.assign(shim.style, {
      position: "absolute", inset: "0", clipPath, pointerEvents: "none",
      background: `linear-gradient(90deg, transparent 40%, ${goldLight} 50%, transparent 60%)`,
      backgroundSize: "200% 100%", animation: "__wtShimmer 1.5s ease-in-out 0.3s 1",
      opacity: "0.15", mixBlendMode: "screen",
    });
    el.appendChild(shim);

    // Label
    const lbl = document.createElement("div");
    Object.assign(lbl.style, { position: "absolute", pointerEvents: "none", opacity: "0.55", textAlign: "center" });
    if (corner === "tl") { lbl.style.top = "22%"; lbl.style.left = "18%"; }
    else { lbl.style.bottom = "22%"; lbl.style.right = "18%"; }
    const lt = document.createElement("p");
    Object.assign(lt.style, { fontFamily: "var(--font-playfair), Georgia, serif", fontStyle: "italic", fontSize: "26px", color: goldLight, letterSpacing: "3px", margin: "0" });
    lt.textContent = corner === "tl" ? (isEmerald ? "The Walima" : "The Barat") : "Ayesha & Muhammad";
    lbl.appendChild(lt);
    const ll = document.createElement("div");
    Object.assign(ll.style, { width: "64px", height: "1px", background: gold, margin: "6px auto 0", opacity: "0.5" });
    lbl.appendChild(ll);
    el.appendChild(lbl);

    return el;
  };

  const halfA = makeHalf("polygon(0 0, 100% 0, 0 100%)", "to bottom right", "tl");
  const halfB = makeHalf("polygon(100% 0, 100% 100%, 0 100%)", "to top left", "br");

  // ── Gold cutting line SVG ──
  const svgNS = "http://www.w3.org/2000/svg";
  const svgWrap = document.createElement("div");
  Object.assign(svgWrap.style, { position: "absolute", inset: "0", pointerEvents: "none", opacity: "1", transition: "opacity 0.35s ease" });
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none");
  svg.style.width = "100%"; svg.style.height = "100%";
  // Glow filter
  const defs = document.createElementNS(svgNS, "defs");
  const filt = document.createElementNS(svgNS, "filter");
  filt.setAttribute("id", "__wtGlow"); filt.setAttribute("x", "-50%"); filt.setAttribute("y", "-50%"); filt.setAttribute("width", "200%"); filt.setAttribute("height", "200%");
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
    if (filter) { l.setAttribute("filter", filter); l.style.opacity = "0.6"; }
    return l;
  };
  const glowL = mkLine("3", gold, "url(#__wtGlow)");
  const sharpL = mkLine("1", goldLight);
  svg.appendChild(glowL); svg.appendChild(sharpL);
  svgWrap.appendChild(svg);

  // ── Particles ──
  const pc = document.createElement("div");
  Object.assign(pc.style, { position: "absolute", inset: "0", pointerEvents: "none", overflow: "hidden" });
  for (let i = 0; i < 20; i++) {
    const t = (i + 0.5) / 20;
    const p = document.createElement("div");
    const sz = 2 + Math.random() * 4;
    const dx = (Math.random() - 0.5) * 80;
    const dy = (Math.random() - 0.5) * 80;
    Object.assign(p.style, {
      position: "absolute", left: `${t * vw}px`, top: `${(1 - t) * vh}px`,
      width: `${sz}px`, height: `${sz}px`, borderRadius: "50%",
      background: Math.random() > 0.4 ? gold : goldLight,
      boxShadow: `0 0 ${sz + 2}px ${gold}`, opacity: "0",
      "--dx": `${dx}px`, "--dy": `${dy}px`,
      animation: `__wtParticle ${0.6 + Math.random() * 0.5}s ease-out ${0.3 + Math.random() * 0.15}s forwards`,
    } as Record<string, string>);
    pc.appendChild(p);
  }

  overlay.appendChild(halfA); overlay.appendChild(halfB); overlay.appendChild(svgWrap); overlay.appendChild(pc);
  document.body.appendChild(overlay);

  // ── Timeline ──
  requestAnimationFrame(() => {
    glowL.setAttribute("stroke-dashoffset", "0");
    sharpL.setAttribute("stroke-dashoffset", "0");
  });

  setTimeout(() => {
    router.push(targetUrl);
    svgWrap.style.opacity = "0";
    const css = "transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.9s ease";
    halfA.style.transition = css; halfB.style.transition = css;
    void halfA.offsetHeight;
    halfA.style.transform = "translate3d(-105%,-105%,0) scale(0.92) rotateZ(-2deg)"; halfA.style.opacity = "0";
    halfB.style.transform = "translate3d(105%,105%,0) scale(0.92) rotateZ(2deg)"; halfB.style.opacity = "0";
    const cleanup = () => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); onDone(); };
    halfA.addEventListener("transitionend", function h(e) {
      if (e.propertyName === "transform") { halfA.removeEventListener("transitionend", h); cleanup(); }
    });
    setTimeout(cleanup, 1600);
  }, 380);
}

// ══════════════════════════════════════════════════════════════
//  PROVIDER
// ══════════════════════════════════════════════════════════════
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isTransitioningRef = useRef(false);

  const navigateWithDiagonalSplit = useCallback(
    (targetUrl: string) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      ensureKeyframes();

      const isMobile = window.innerWidth < 640;
      const isEmerald = window.location.pathname.includes("walima");
      const onDone = () => { isTransitioningRef.current = false; };

      const overlay = document.createElement("div");
      Object.assign(overlay.style, {
        position: "fixed", inset: "0", zIndex: "99999",
        pointerEvents: "none", overflow: "hidden", userSelect: "none",
      });

      if (isMobile) {
        buildMobileTransition(overlay, isEmerald, router, targetUrl, onDone);
      } else {
        buildDesktopTransition(overlay, isEmerald, router, targetUrl, onDone);
      }
    },
    [router],
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateWithDiagonalSplit,
        isTransitioning: isTransitioningRef.current,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}
