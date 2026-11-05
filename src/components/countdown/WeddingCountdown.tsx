"use client";

import { useEffect, useState } from "react";
import { CornerFiligree } from "@/components/decorations/MughalOrnaments";

interface CountdownProps {
  targetDate: string; // ISO string with timezone e.g. 2026-12-11T19:00:00+05:00
  title?: string;
  themeColor?: string;
}

export function WeddingCountdown({
  targetDate,
  title = "COUNTDOWN TO THE CELEBRATION",
  themeColor = "#D6B56D",
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const destination = new Date(targetDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = destination - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <div className="relative max-w-3xl mx-auto w-full p-6 sm:p-8 rounded-2xl bg-[#FFF8EB]/90 backdrop-blur-md border border-[#D6B56D]/40 shadow-xl overflow-hidden text-center my-8">
      <CornerFiligree position="top-left" color={themeColor} size={36} />
      <CornerFiligree position="top-right" color={themeColor} size={36} />
      <CornerFiligree position="bottom-left" color={themeColor} size={36} />
      <CornerFiligree position="bottom-right" color={themeColor} size={36} />

      <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#B89555] block mb-2">
        Auspicious Moments Await
      </span>
      <h3 className="font-serif text-lg sm:text-2xl text-[#123D32] uppercase tracking-wider mb-6">
        {title}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 relative z-10">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-b from-white to-[#FAF5EB] border border-[#D6B56D]/30 shadow-sm transition-transform hover:-translate-y-1 duration-300"
          >
            <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123D32] tracking-tight">
              {mounted ? String(unit.value).padStart(2, "0") : "--"}
            </span>
            <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B89555] mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

