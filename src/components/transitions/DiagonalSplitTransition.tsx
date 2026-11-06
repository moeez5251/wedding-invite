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

/**
 * Imperative DOM-driven diagonal split transition.
 *
 * Why imperative?  React's state batching + Next.js router.push() unmounting
 * the page means setState-driven overlays either never paint or get torn down
 * mid-animation.  By creating real DOM nodes, animating them with
 * requestAnimationFrame, and cleaning up with transitionend / setTimeout,
 * the overlay is decoupled from React's render cycle entirely.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isTransitioningRef = useRef(false);

  const navigateWithDiagonalSplit = useCallback(
    (targetUrl: string) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      // ---- Detect current theme ----
      const isEmerald = window.location.pathname.includes("walima");

      // ---- Palette ----
      const bgFrom = isEmerald ? "#022019" : "#1a0408";
      const bgVia = isEmerald ? "#093529" : "#2d070f";
      const bgTo = isEmerald ? "#041a14" : "#140206";
      const gold = "#D6B56D";

      // ---- Create root overlay (fixed, full-viewport, above everything) ----
      const overlay = document.createElement("div");
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "99999",
        pointerEvents: "none",
        overflow: "hidden",
        userSelect: "none",
      });

      // ---- Helper: create a diagonal half ----
      const makeHalf = (
        clipPath: string,
        bgGradientDir: string,
      ): HTMLDivElement => {
        const el = document.createElement("div");
        Object.assign(el.style, {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          clipPath,
          willChange: "transform, opacity",
          transform: "translate3d(0,0,0)",
          opacity: "1",
          background: `linear-gradient(${bgGradientDir}, ${bgFrom}, ${bgVia}, ${bgTo})`,
        });

        // Gold dot pattern overlay
        const pattern = document.createElement("div");
        Object.assign(pattern.style, {
          position: "absolute",
          inset: "0",
          opacity: "0.15",
          backgroundImage: `radial-gradient(circle, ${gold} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        });
        el.appendChild(pattern);

        // Gold edge border line
        const edge = document.createElement("div");
        Object.assign(edge.style, {
          position: "absolute",
          inset: "0",
          borderBottom: `2px solid ${gold}`,
          clipPath,
          pointerEvents: "none",
        });
        el.appendChild(edge);

        return el;
      };

      const halfA = makeHalf(
        "polygon(0 0, 100% 0, 0 100%)",
        "to bottom right",
      );
      const halfB = makeHalf(
        "polygon(100% 0, 100% 100%, 0 100%)",
        "to top left",
      );

      // ---- Gold cutting line (SVG) ----
      const svgNS = "http://www.w3.org/2000/svg";
      const svgWrap = document.createElement("div");
      Object.assign(svgWrap.style, {
        position: "absolute",
        inset: "0",
        pointerEvents: "none",
        opacity: "1",
        transition: "opacity 0.2s ease",
      });
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 100 100");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.style.width = "100%";
      svg.style.height = "100%";
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", "0");
      line.setAttribute("y1", "100");
      line.setAttribute("x2", "100");
      line.setAttribute("y2", "0");
      line.setAttribute("stroke", gold);
      line.setAttribute("stroke-width", "1.4");
      line.setAttribute("stroke-dasharray", "142");
      line.setAttribute("stroke-dashoffset", "142");
      line.style.transition = "stroke-dashoffset 0.28s ease-out";
      svg.appendChild(line);
      svgWrap.appendChild(svg);

      overlay.appendChild(halfA);
      overlay.appendChild(halfB);
      overlay.appendChild(svgWrap);
      document.body.appendChild(overlay);

      // ---- STAGE 1: Draw gold line (0 → 280ms) ----
      requestAnimationFrame(() => {
        line.setAttribute("stroke-dashoffset", "0");
      });

      // ---- STAGE 2: Navigate + split the halves apart (at 300ms) ----
      setTimeout(() => {
        // Navigate underneath the overlay
        router.push(targetUrl);

        // Fade out the cutting line
        svgWrap.style.opacity = "0";

        // Apply CSS transition on both halves
        const transitionCSS =
          "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.9s ease";
        halfA.style.transition = transitionCSS;
        halfB.style.transition = transitionCSS;

        // Force browser to commit current styles before animating
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        halfA.offsetHeight;

        // Move halves into opposite corners
        halfA.style.transform =
          "translate3d(-110%, -110%, 0) scale(0.92) rotateZ(-2deg)";
        halfA.style.opacity = "0";

        halfB.style.transform =
          "translate3d(110%, 110%, 0) scale(0.92) rotateZ(2deg)";
        halfB.style.opacity = "0";

        // ---- STAGE 3: Clean up after animation finishes ----
        const cleanup = () => {
          if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
          isTransitioningRef.current = false;
        };

        // Listen for transitionend on one half as primary cleanup trigger
        halfA.addEventListener("transitionend", function handler(e) {
          if (e.propertyName === "transform") {
            halfA.removeEventListener("transitionend", handler);
            cleanup();
          }
        });

        // Safety fallback in case transitionend never fires
        setTimeout(cleanup, 1600);
      }, 300);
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
