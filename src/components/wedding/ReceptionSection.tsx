"use client";

import React from "react";
import { weddingConfig } from "@/config/wedding";
import { RoyalOrnamentDivider } from "@/components/decorations/RoyalCardElements";
import { Phone, MessageCircle } from "lucide-react";

interface ReceptionSectionProps {
  theme?: "emerald" | "burgundy";
}

export function ReceptionSection({ theme = "emerald" }: ReceptionSectionProps) {
  const { reception } = weddingConfig;
  if (!reception || !reception.contacts?.length) return null;

  const isEmerald = theme === "emerald";
  const containerBg = isEmerald ? "bg-[#041a13]/90" : "bg-[#1a0408]/90";
  const cardBg = isEmerald ? "bg-[#092b21]/80 hover:bg-[#0d3b2e]" : "bg-[#28060d]/80 hover:bg-[#320811]";
  const btnTelBg = isEmerald ? "bg-[#05261d]" : "bg-[#180307]";

  return (
    <section className="w-full max-w-4xl mx-auto my-8 sm:my-12 px-2 relative z-20">
      <div className={`relative rounded-2xl sm:rounded-3xl border-2 border-[#D6B56D]/70 ${containerBg} backdrop-blur-md p-6 sm:p-8 md:p-10 shadow-2xl overflow-hidden text-center`}>
        {/* Corner Flourishes */}
        <div className="absolute top-3 left-3 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-l-2 border-[#D6B56D]/60 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-3 right-3 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-r-2 border-[#D6B56D]/60 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-l-2 border-[#D6B56D]/60 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-r-2 border-[#D6B56D]/60 rounded-br-lg pointer-events-none" />

        {/* Section Header */}
        <div className="max-w-xl mx-auto space-y-2 mb-6 sm:mb-8">
          <span className="text-[10px] sm:text-xs uppercase font-sans tracking-[0.25em] text-[#D6B56D] font-semibold">
            Cordially Awaiting You
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#ffe5a3] font-normal italic tracking-wide">
            {reception.title}
          </h2>
          {reception.subtitle && (
            <p className="font-serif text-xs sm:text-sm text-[#e8d7b5]/80 italic">
              {reception.subtitle}
            </p>
          )}
          <RoyalOrnamentDivider className="my-3 text-[#D6B56D]" />
        </div>

        {/* Two Person Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
          {reception.contacts.map((contact, index) => {
            const rawDigits = contact.phone.replace(/[^0-9]/g, "");
            const whatsappUrl = `https://wa.me/${rawDigits}`;
            const telUrl = `tel:${contact.phone.replace(/\s+/g, "")}`;

            return (
              <div
                key={index}
                className={`relative rounded-2xl p-5 sm:p-6 border border-[#D6B56D]/50 ${cardBg} transition-all duration-300 flex flex-col items-center justify-between text-center group`}
              >
                {/* Subtle Inner Accent */}
                <div className="w-10 h-10 rounded-full bg-[#D6B56D]/15 border border-[#D6B56D]/40 flex items-center justify-center text-[#ffe5a3] mb-3 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4 text-[#D6B56D]" />
                </div>

                <div className="space-y-1 mb-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#ffe5a3] font-medium tracking-wide">
                    {contact.name}
                  </h3>
                  {contact.relation && (
                    <p className="text-[11px] uppercase tracking-wider font-sans text-[#D6B56D]/80 font-medium">
                      {contact.relation}
                    </p>
                  )}
                  <p className="text-sm sm:text-base font-sans font-medium text-[#FFF8EB] tracking-wider pt-1">
                    {contact.phone}
                  </p>
                </div>

                {/* Direct Action Buttons: Call & WhatsApp */}
                <div className="w-full flex items-center justify-center gap-2.5 pt-2 border-t border-[#D6B56D]/20">
                  <a
                    href={telUrl}
                    className={`flex-1 py-2 px-3 rounded-full ${btnTelBg} border border-[#D6B56D]/60 text-xs font-sans font-semibold tracking-wider text-[#ffe5a3] hover:bg-[#D6B56D] hover:text-[#041a13] transition-colors flex items-center justify-center gap-1.5`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-full bg-[#123D32] border border-[#D6B56D]/60 text-xs font-sans font-semibold tracking-wider text-[#FFF8EB] hover:bg-[#1a5747] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#86efac]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
