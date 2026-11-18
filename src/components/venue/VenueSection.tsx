"use client";

import { EventDetails } from "@/config/wedding";
import { downloadCalendarEvent } from "@/lib/calendar";
import { CornerFiligree, JaliDivider } from "@/components/decorations/MughalOrnaments";
import { MapPin, Navigation, CalendarPlus, Clock } from "lucide-react";

interface VenueSectionProps {
  eventKey: "barat" | "walima";
  event: EventDetails;
}

export function VenueSection({ eventKey, event }: VenueSectionProps) {
  const isBarat = eventKey === "barat";
  const themeBg = isBarat ? "bg-[#701E32]/5" : "bg-[#123D32]/5";
  const accentBorder = isBarat ? "border-[#701E32]/30" : "border-[#123D32]/30";
  const tagBg = isBarat ? "bg-[#701E32] text-[#FFF8EB]" : "bg-[#123D32] text-[#FFF8EB]";

  return (
    <section className={`w-full py-16 px-4 sm:px-6 md:px-8 ${themeBg} relative overflow-hidden`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className={`inline-block text-[11px] font-sans font-semibold uppercase tracking-[0.25em] px-4 py-1 rounded-full ${tagBg} mb-3 shadow-sm`}>
            Event Destination &amp; Schedule
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#123D32] tracking-wide">
            Venue &amp; Location
          </h2>
          <p className="font-serif italic text-[#745B1C] text-base mt-2">
            We eagerly anticipate welcoming you with warm hospitality and celebration
          </p>
          <JaliDivider />
        </div>

        {/* Venue Information Card */}
        <div className={`relative bg-[#FFF8EB] rounded-3xl p-6 sm:p-10 border ${accentBorder} shadow-xl overflow-hidden`}>
          <CornerFiligree position="top-left" size={40} />
          <CornerFiligree position="top-right" size={40} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Venue details */}
            <div className="space-y-6 text-left">
              <div>
                <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B89555] block">
                  Imperial Hotel &amp; Banquets
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#123D32] mt-1">
                  {event.venue}
                </h3>
                {event.hall && (
                  <p className="font-serif text-lg text-[#701E32] font-semibold mt-1">
                    {event.hall}
                  </p>
                )}
              </div>

              <div className="space-y-3 border-y border-[#D6B56D]/30 py-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B89555] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-sans font-medium text-[#1d1c16]">
                      {event.address}
                    </p>
                    <p className="text-xs text-[#717975]">{event.city}, {event.country}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B89555] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-sans font-medium text-[#1d1c16]">
                      {event.dateDisplay} at {event.timeDisplay}
                    </p>
                    <p className="text-xs text-[#717975]">{event.hijriDate}</p>
                  </div>
                </div>

                {event.dressCode && (
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-[#B89555]" />
                    </div>
                    <div>
                      <p className="text-xs font-sans font-medium text-[#745B1C]">
                        Dress Code: {event.dressCode}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#123D32] text-[#FFF8EB] text-xs font-semibold uppercase tracking-wider hover:bg-[#1a5244] transition-all shadow-md"
                >
                  <MapPin className="w-4 h-4 text-[#D6B56D]" />
                  Open Google Maps
                </a>

                <a
                  href={event.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF5EB] text-[#123D32] border border-[#D6B56D] text-xs font-semibold uppercase tracking-wider hover:bg-[#D6B56D]/20 transition-all shadow-sm"
                >
                  <Navigation className="w-4 h-4 text-[#B89555]" />
                  Get Directions
                </a>

                <button
                  onClick={() => downloadCalendarEvent(eventKey)}
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#701E32] text-[#FFF8EB] text-xs font-semibold uppercase tracking-wider hover:bg-[#8e2840] transition-all shadow-md"
                >
                  <CalendarPlus className="w-4 h-4 text-[#D6B56D]" />
                  Add to Calendar
                </button>
              </div>
            </div>

            {/* Right: Interactive Map Simulation Preview */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#D6B56D]/40 shadow-inner h-64 sm:h-72 bg-[#f0eae0] flex flex-col items-center justify-center p-6 text-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#123D32_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#123D32] text-[#D6B56D] flex items-center justify-center shadow-lg mb-3 animate-bounce">
                  <MapPin className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#123D32]">
                  {event.venue}
                </h4>
                <p className="text-xs text-[#717975] max-w-xs mt-1">
                  {event.address}, {event.city}
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-sans font-semibold uppercase tracking-widest text-[#701E32] hover:underline"
                  >
                    View Interactive Map →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

