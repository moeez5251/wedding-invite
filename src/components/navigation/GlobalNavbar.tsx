"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { weddingConfig } from "@/config/wedding";
import { useDiagonalTransition } from "@/components/transitions/DiagonalSplitTransition";
import { Menu, X } from "lucide-react";

export function GlobalNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { navigateWithDiagonalSplit, prefetchPage } = useDiagonalTransition();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "COVER", href: "/" },
    { name: "BARAT", href: "/barat" },
    { name: "WALIMA", href: "/walima" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname === href) return;
    navigateWithDiagonalSplit(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 font-sans ${
        scrolled
          ? "bg-black/85 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-2.5 border-b border-[#D6B56D]/30"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Wedding Monogram */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          onMouseEnter={() => prefetchPage("/")}
          onTouchStart={() => prefetchPage("/")}
          className="group flex items-center gap-2 sm:gap-3 transition-transform hover:scale-105 shrink-0 min-w-0"
        >
          <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1b0409] border border-[#D6B56D] group-hover:border-[#ffe4a0] transition-colors shrink-0 overflow-hidden">
            <span className="font-serif text-[#ffe4a0] font-bold text-[11px] sm:text-xs tracking-wide whitespace-nowrap leading-none">
              {weddingConfig.monogram}
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-left whitespace-nowrap">
            <span className="text-[9px] uppercase font-sans tracking-[0.25em] text-[#D6B56D] font-semibold">
              Royal Wedding Suite
            </span>
            <span className="font-serif text-xs sm:text-sm font-semibold text-[#FFF8EB] -mt-0.5 tracking-wide italic">
              {weddingConfig.groom.name} &amp; {weddingConfig.bride.name}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links with Diagonal Split Transition */}
        <nav className="hidden md:flex items-center gap-1 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full border border-[#D6B56D]/40">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => prefetchPage(link.href)}
                onTouchStart={() => prefetchPage(link.href)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-[#D6B56D] text-[#1b0409]"
                    : "text-[#FFF8EB]/80 hover:text-[#ffe4a0] hover:bg-[#D6B56D]/15"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#rsvp"
            className="ml-2 px-4 py-1.5 rounded-full bg-[#701E32] text-[#FFF8EB] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#8e2840] border border-[#D6B56D]/40 transition-colors"
          >
            RSVP
          </a>
        </nav>

        {/* Event Quick Switcher */}
        <div className="flex items-center gap-2">
          {pathname !== "/" && (
            <a
              href={pathname === "/barat" ? "/walima" : "/barat"}
              onClick={(e) => handleNavClick(e, pathname === "/barat" ? "/walima" : "/barat")}
              onMouseEnter={() => prefetchPage(pathname === "/barat" ? "/walima" : "/barat")}
              onTouchStart={() => prefetchPage(pathname === "/barat" ? "/walima" : "/barat")}
              className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-1.5 rounded-full border border-[#D6B56D]/70 bg-black/60 text-[#ffe4a0] hover:bg-[#D6B56D] hover:text-[#1b0409] transition-all cursor-pointer"
            >
              <span>{pathname === "/barat" ? "Explore Walima →" : "Explore Barat →"}</span>
            </a>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-black/60 text-[#D6B56D] border border-[#D6B56D]/50 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#180307]/95 backdrop-blur-xl border-b border-[#D6B56D]/40 px-6 py-6 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 text-center">
          <div className="flex justify-between items-center border-b border-[#D6B56D]/20 pb-2">
            <span className="font-serif text-[#ffe4a0] font-semibold text-sm">
              {weddingConfig.monogram}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#D6B56D]">
              Private Invitation
            </span>
          </div>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onTouchStart={() => prefetchPage(link.href)}
                onMouseEnter={() => prefetchPage(link.href)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all ${
                  isActive
                    ? "bg-[#D6B56D] text-[#180307]"
                    : "text-[#FFF8EB] hover:bg-[#D6B56D]/20"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#rsvp"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-center rounded-xl bg-[#701E32] text-[#FFF8EB] text-xs font-semibold tracking-widest uppercase border border-[#D6B56D]/50"
          >
            CONFIRM ATTENDANCE (RSVP)
          </a>
        </div>
      )}
    </header>
  );
}
