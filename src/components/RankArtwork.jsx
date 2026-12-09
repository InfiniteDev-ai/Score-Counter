import React from 'react';

export function RankArtwork({ rankId, variant = 0, className = 'w-12 h-12' }) {
  if (rankId === 'bronze') {
    return (
      <svg className={className} viewBox="0 0 64 40" fill="none">
        <rect x="3" y="5" width="58" height="30" rx="5" fill="#B45309" stroke="#FBBF24" strokeWidth="2" />
        <path d="M6 8h52v5H6z" fill="#F59E0B" opacity="0.45" />
        <path d="M6 29h52v3H6z" fill="#451A03" opacity="0.55" />
        {variant % 2 === 1 && <line x1="32" y1="5" x2="32" y2="35" stroke="#451A03" strokeWidth="2" />}
      </svg>
    );
  }

  if (rankId === 'silver') {
    return (
      <svg className={className} viewBox="0 0 64 40" fill="none">
        <rect x="3" y="6" width="58" height="28" rx="4" fill="#64748B" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M8 10h48v6H8z" fill="#F8FAFC" opacity="0.35" />
        <circle cx="11" cy="13" r="2" fill="#F1F5F9" />
        <circle cx="53" cy="13" r="2" fill="#F1F5F9" />
        <circle cx="11" cy="27" r="2" fill="#CBD5E1" />
        <circle cx="53" cy="27" r="2" fill="#CBD5E1" />
      </svg>
    );
  }

  if (rankId === 'gold') {
    return (
      <svg className={className} viewBox="0 0 64 40" fill="none">
        <polygon points="10,8 54,8 60,32 4,32" fill="#EAB308" stroke="#FEF08A" strokeWidth="2" />
        <polygon points="14,12 50,12 53,22 11,22" fill="#FEF9C3" opacity="0.45" />
        <line x1="20" y1="15" x2="44" y2="15" stroke="#A16207" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (rankId === 'platinum') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none">
        <polygon points="24,3 42,14 37,42 11,42 6,14" fill="#22D3EE" fillOpacity="0.45" stroke="#CFFAFE" strokeWidth="2.2" />
        <polygon points="24,9 35,16 32,36 16,36 13,16" fill="#A5F3FC" fillOpacity="0.35" />
      </svg>
    );
  }

  if (rankId === 'diamond') {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none">
        <polygon points="14,6 34,6 44,18 24,43 4,18" fill="#38BDF8" fillOpacity="0.5" stroke="#E0F2FE" strokeWidth="2.2" />
        <polyline points="4,18 24,23 44,18" stroke="#E0F2FE" strokeWidth="1.6" />
        <polyline points="14,6 19,23 24,43 29,23 34,6" stroke="#BAE6FD" strokeWidth="1.4" />
      </svg>
    );
  }

  if (rankId === 'master') {
    return (
      <svg className={className} viewBox="0 0 56 44" fill="none">
        <path d="M6 34L11 11L22 22L28 7L34 22L45 11L50 34H6Z" fill="#EC4899" fillOpacity="0.55" stroke="#FBCFE8" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="8" y="34" width="40" height="5" rx="2" fill="#F472B6" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 52 52" fill="none">
      <polygon
        points="26,3 32,18 48,19 36,29 40,45 26,36 12,45 16,29 4,19 20,18"
        fill="#FBBF24"
        fillOpacity="0.6"
        stroke="#FEF3C7"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
