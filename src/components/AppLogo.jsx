import React from 'react';

export function AppLogo({ className = 'w-16 h-16' }) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="Snooker Score Counter logo"
    >
      <defs>
        <linearGradient id="snookerLogoBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2BD0B2" />
          <stop offset="1" stopColor="#0A7A68" />
        </linearGradient>
        <linearGradient id="snookerLogoGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="snookerLogoText" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DCFFF7" />
        </linearGradient>
      </defs>
      <rect x="41" y="41" width="430" height="430" rx="142" fill="url(#snookerLogoBody)" />
      <rect
        x="41"
        y="41"
        width="430"
        height="270"
        rx="142"
        fill="url(#snookerLogoGloss)"
        opacity="0.6"
      />
      <rect
        x="43"
        y="43"
        width="426"
        height="426"
        rx="140"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="3"
      />
      <text
        x="256"
        y="270"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Arial Rounded MT Bold', 'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="218"
        fill="url(#snookerLogoText)"
      >
        +10
      </text>
    </svg>
  );
}
