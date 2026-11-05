"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { weddingConfig } from "@/config/wedding";
import { Menu, X } from "lucide-react";

export function GlobalNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "BARAT", href: "/barat" },
    { name: "WALIMA", href: "/walima" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 font-sans ${
        scrolled
          ? "bg-[#FAF5EB]/95 backdrop-blur-md shadow-[0_4px_25px_rgba(18,61,50,0.08)] py-3 border-b border-[#D6B56D]/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Wedding Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-3 transition-transform hover:scale-105"
        >
          <div className="relative flex items-center justify-center w-13 h-13 rounded-full bg-[#123D32] border-2 border-[#D6B56D] shadow-md group-hover:border-[#FFF8EB] transition-colors">
            <span className="font-sans text-[#D6B56D] font-bold text-xs tracking-widest">
              {weddingConfig.monogram}
            </span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#B89555] font-semibold">
              The Royal Union
            </span>
            <span className="font-sans text-sm md:text-base font-semibold text-[#123D32] -mt-1 tracking-wide">
              {weddingConfig.bride.name} &amp; {weddingConfig.groom.name}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#FFF8EB]/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#D6B56D]/40 shadow-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-5 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-[#123D32] text-[#FFF8EB] shadow-sm"
                    : "text-[#1d1c16]/80 hover:text-[#123D32] hover:bg-[#D6B56D]/15"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <a
            href="#rsvp"
            className="ml-2 px-4 py-1.5 rounded-full bg-[#701E32] text-[#FFF8EB] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#8e2840] transition-colors shadow-sm"
          >
            RSVP
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {pathname !== "/" && (
            <Link
              href={pathname === "/barat" ? "/walima" : "/barat"}
              className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-full border border-[#D6B56D] bg-[#FFF8EB]/90 text-[#123D32] hover:bg-[#123D32] hover:text-[#FFF8EB] transition-all shadow-sm"
            >
              <span>{pathname === "/barat" ? "View Walima" : "View Barat"}</span>
            </Link>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-[#123D32] text-[#D6B56D] border border-[#D6B56D]/50 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF8EB] border-b border-[#D6B56D]/30 px-6 py-6 shadow-xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
        
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all ${
                  isActive
                    ? "bg-[#123D32] text-[#FFF8EB]"
                    : "text-[#1d1c16] hover:bg-[#D6B56D]/20"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <a
            href="#rsvp"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-center rounded-xl bg-[#701E32] text-[#FFF8EB] text-xs font-semibold tracking-widest uppercase shadow-md"
          >
            CONFIRM RSVP
          </a>
        </div>
      )}
    </header>
  );
}