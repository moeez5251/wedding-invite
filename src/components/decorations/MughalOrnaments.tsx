import React from "react";

// Multi-foil cusped Mughal Mehrab Arch Frame
export function MughalArchFrame({
  children,
  className = "",
  borderColor = "#D6B56D",
  fill = "none",
}: {
  children?: React.ReactNode;
  className?: string;
  borderColor?: string;
  fill?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Decorative SVG Header Arch */}
      <div className="w-full flex justify-center pointer-events-none -mb-1">
        <svg
          viewBox="0 0 600 90"
          className="w-full max-w-[600px] h-auto drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Outer Foil Path */}
          <path
            d="M 30 90 C 30 50, 70 35, 150 35 C 190 35, 230 20, 270 20 C 285 20, 295 5, 300 0 C 305 5, 315 20, 330 20 C 370 20, 410 35, 450 35 C 530 35, 570 50, 570 90"
            stroke={borderColor}
            strokeWidth="2"
            fill={fill}
            opacity="0.85"
          />
          {/* Inner Accent Line */}
          <path
            d="M 50 90 C 50 60, 85 45, 155 45 C 195 45, 235 30, 275 30 C 288 30, 296 15, 300 10 C 304 15, 312 30, 325 30 C 365 30, 405 45, 445 45 C 515 45, 550 60, 550 90"
            stroke={borderColor}
            strokeWidth="1"
            strokeDasharray="4 2"
            fill="none"
            opacity="0.6"
          />
          {/* Central Finial Motif */}
          <circle cx="300" cy="5" r="3" fill={borderColor} />
          <path d="M 300 0 L 297 7 L 303 7 Z" fill={borderColor} />
        </svg>
      </div>

      {children}
    </div>
  );
}

// Royal Corner Filigree Ornament
export function CornerFiligree({
  position = "top-left",
  color = "#D6B56D",
  size = 48,
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  color?: string;
  size?: number;
}) {
  const rotationClass = {
    "top-left": "",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }[position];

  return (
    <div
      className={`absolute pointer-events-none ${
        position.includes("top") ? "top-3" : "bottom-3"
      } ${
        position.includes("left") ? "left-3" : "right-3"
      } ${rotationClass}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full opacity-80"
      >
        <path
          d="M 4 4 L 4 36 C 4 20, 20 4, 36 4 Z"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 12 12 C 12 24, 24 12, 28 28 C 16 28, 28 16, 12 12 Z"
          stroke={color}
          strokeWidth="1"
          fill={color}
          fillOpacity="0.25"
        />
        <circle cx="8" cy="8" r="2.5" fill={color} />
        <circle cx="20" cy="8" r="1.5" fill={color} />
        <circle cx="8" cy="20" r="1.5" fill={color} />
        <path d="M 4 4 L 38 4" stroke={color} strokeWidth="1.5" />
        <path d="M 4 4 L 4 38" stroke={color} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

// Mughal Jali / Paisley Separator
export function JaliDivider({
  color = "#D6B56D",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div className={`w-full flex items-center justify-center my-6 select-none ${className}`}>
      <div className="h-[1px] flex-1 max-w-[120px] sm:max-w-[180px] bg-gradient-to-r from-transparent to-[#D6B56D]" />
      <div className="mx-3 flex items-center gap-1.5 opacity-90">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Royal Lotus / Paisley Crest */}
          <path
            d="M12 2C12 2 14.5 7.5 17 9C19.5 10.5 22 12 22 15C22 18.5 18 21 12 21C6 21 2 18.5 2 15C2 12 4.5 10.5 7 9C9.5 7.5 12 2 12 2Z"
            stroke={color}
            strokeWidth="1.2"
            fill={color}
            fillOpacity="0.18"
          />
          <circle cx="12" cy="14" r="2" fill={color} />
        </svg>
      </div>
      <div className="h-[1px] flex-1 max-w-[120px] sm:max-w-[180px] bg-gradient-to-l from-transparent to-[#D6B56D]" />
    </div>
  );
}

// Floating Petals and Sparkles
export function FloatingPetals({ count = 12 }: { count?: number }) {
  const petals = Array.from({ length: count });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((_, i) => {
        const left = `${(i * 19) % 100}%`;
        const delay = `${(i * 1.3) % 7}s`;
        const duration = `${12 + (i % 6) * 3}s`;
        const size = 12 + (i % 3) * 6;
        const isGold = i % 3 === 0;

        return (
          <div
            key={i}
            className="absolute -top-10 opacity-70 animate-petal-fall"
            style={{
              left,
              animationDelay: delay,
              animationDuration: duration,
              width: size,
              height: size,
            }}
          >
            <svg viewBox="0 0 30 30" fill="none" className="w-full h-full">
              <path
                d="M15 0 C25 8, 28 20, 15 30 C2 20, 5 8, 15 0 Z"
                fill={isGold ? "#D6B56D" : "#701E32"}
                fillOpacity={isGold ? "0.6" : "0.5"}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

