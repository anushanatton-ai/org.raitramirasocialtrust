import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  theme?: "light" | "dark";
}

export default function Logo({ className = "", iconOnly = false, theme = "light" }: LogoProps) {
  const forestGreen = "#125c1a";
  const limeGreen = "#9bc833";
  const goldenYellow = "#f6b426";

  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      {/* Dynamic Emblem */}
      <svg
        className="w-12 h-12 flex-shrink-0"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Symmetrical Green Leaves at the bottom */}
        {/* Outer Dark Green Leaves */}
        <path
          d="M100 160 C50 160, 20 120, 20 90 C50 100, 80 110, 100 135"
          fill={forestGreen}
          opacity="0.85"
        />
        <path
          d="M100 160 C150 160, 180 120, 180 90 C150 100, 120 110, 100 135"
          fill={forestGreen}
          opacity="0.85"
        />

        {/* Inner Light Green Leaves */}
        <path
          d="M100 160 C60 160, 35 130, 35 105 C60 110, 85 115, 100 135"
          fill={limeGreen}
        />
        <path
          d="M100 160 C140 160, 165 130, 165 105 C140 110, 115 115, 100 135"
          fill={limeGreen}
        />

        {/* Core Center Leaf overlay */}
        <path
          d="M100 162 C85 162, 70 145, 70 125 C85 135, 95 140, 100 152 C105 140, 115 135, 130 125 C130 145, 115 162, 100 162 Z"
          fill={forestGreen}
        />

        {/* Golden Emerging Tech-Tree Structure */}
        {/* Trunk */}
        <rect x="96" y="80" width="8" height="60" rx="4" fill={goldenYellow} />
        <rect x="94" y="60" width="12" height="25" rx="3" fill={goldenYellow} />

        {/* Level 1 Branches (Lower) */}
        <path
          d="M98 120 L75 100 L75 80 L65 80 L65 70 M75 80 L85 80"
          stroke={goldenYellow}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M102 120 L125 100 L125 80 L135 80 L135 70 M125 80 L115 80"
          stroke={goldenYellow}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Level 2 Branches (Middle) */}
        <path
          d="M98 95 L65 75 L65 55 L50 55 M65 65 L75 65 M50 55 L50 45"
          stroke={goldenYellow}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M102 95 L135 75 L135 55 L150 55 M135 65 L125 65 M150 55 L150 45"
          stroke={goldenYellow}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Level 3 Crown Branches (Top grid) */}
        <path
          d="M100 65 L80 50 L80 30 M80 40 L90 40 L90 25 M80 30 L70 30 L70 20"
          stroke={goldenYellow}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100 65 L120 50 L120 30 M120 40 L110 40 L110 25 M120 30 L130 30 L130 20"
          stroke={goldenYellow}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top Center Bud */}
        <circle cx="100" cy="45" r="5" fill={goldenYellow} />
        <circle cx="100" cy="25" r="4" fill={goldenYellow} />
      </svg>

      {/* Brand Text */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-baseline">
            <span
              style={{ color: forestGreen }}
              className="text-2xl font-bold tracking-tight font-sans"
            >
              Raita
            </span>
            <span
              style={{ color: limeGreen }}
              className="text-2xl font-semibold italic tracking-tight font-sans"
            >
              Mitra
            </span>
          </div>
          
          {/* Subtitle with divider lines */}
          <div className="flex items-center space-x-1 mt-[-2px]">
            <span className="h-[1px] w-5 bg-gray-300 dark:bg-gray-600"></span>
            <span
              style={{ color: forestGreen }}
              className="text-[10px] font-bold tracking-[0.16em] uppercase font-sans whitespace-nowrap"
            >
              Social Trust®
            </span>
            <span className="h-[1px] w-5 bg-gray-300 dark:bg-gray-600"></span>
          </div>
        </div>
      )}
    </div>
  );
}
