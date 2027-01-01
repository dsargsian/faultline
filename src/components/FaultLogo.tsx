import React from "react";

interface FaultLogoProps {
  className?: string;
}

export function FaultLogo({ className = "w-7 h-7" }: FaultLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer tectonic frame */}
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="4"
        fill="#0D1015"
        stroke="#273142"
        strokeWidth="1.5"
      />
      {/* Upper shifted plate */}
      <path
        d="M5 13L13 13L16 9L22 15L26 11L31 11"
        stroke="#E2FF32"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Lower fractured plate */}
      <path
        d="M5 24L11 24L15 20L20 26L25 21L31 21"
        stroke="#FF3B5C"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeOpacity="0.85"
      />
      {/* Epicenter dot */}
      <circle cx="16" cy="9" r="2" fill="#E2FF32" />
    </svg>
  );
}
