import { PLAYER_COLOR_PALETTE } from '../data/snookerConfig';

export function hexToRgb(hex) {
  const clean = (hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 27, g: 120, b: 184 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function shadeHex(hex, percent) {
  const { r, g, b } = hexToRgb(hex);
  const adjust = (val) =>
    Math.max(0, Math.min(255, Math.round(val + (val * percent) / 100)));
  const toHex = (n) => n.toString(16).padStart(2, '0');
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}

export function mixHex(hexA, hexB, ratioB = 0.5) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const t = Math.max(0, Math.min(1, ratioB));
  const mix = (x, y) => Math.round(x * (1 - t) + y * t);
  const toHex = (n) => n.toString(16).padStart(2, '0');
  return `#${toHex(mix(a.r, b.r))}${toHex(mix(a.g, b.g))}${toHex(mix(a.b, b.b))}`;
}

export function getRankSurfacePalette(rank) {
  const base = rank.appBg;
  return {
    base,
    ink: shadeHex(base, -55),
    cardBg: mixHex(base, '#FFFFFF', 0.93),
    cardBorder: mixHex(base, '#FFFFFF', 0.55),
    panelBg: mixHex(base, '#FFFFFF', 0.88),
    panelBorder: mixHex(base, '#FFFFFF', 0.72),
    buttonBg: mixHex(base, '#FFFFFF', 0.85),
    trackBg: mixHex(base, '#FFFFFF', 0.8),
    ctaText: getContrastTextColor(base),
  };
}

export function getContrastTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#161B22' : '#FFFFFF';
}

export function resolvePlayerPalette(player) {
  if (player.customColor) {
    return {
      name: 'Custom Color',
      bg: player.customColor,
      header: shadeHex(player.customColor, -14),
      text: getContrastTextColor(player.customColor),
    };
  }
  return (
    PLAYER_COLOR_PALETTE[player.colorIndex % PLAYER_COLOR_PALETTE.length] ||
    PLAYER_COLOR_PALETTE[0]
  );
}

export function findMatchedSpecialWord(name, specialWords = []) {
  if (!name || !Array.isArray(specialWords)) return null;
  const upperName = name.toUpperCase();
  for (const rawWord of specialWords) {
    const word = (rawWord || '').trim().toUpperCase();
    if (!word) continue;
    if (/^[A-Z0-9]+$/.test(word)) {
      const regex = new RegExp(`(^|[^A-Z0-9])${word}([^A-Z0-9]|$)`, 'i');
      if (regex.test(upperName)) return word;
    } else if (upperName.includes(word)) {
      return word;
    }
  }
  return null;
}

export function formatRemainingTime(ms) {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}h ${minutes}m ${seconds}s`;
}
