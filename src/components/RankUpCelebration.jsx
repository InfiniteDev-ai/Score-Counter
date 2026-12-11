import React, { useMemo } from 'react';
import { RankArtwork } from './RankArtwork';
import { getContrastTextColor, shadeHex } from '../utils/playerHelpers';

const CONFETTI_COUNT = 30;

export function RankUpCelebration({ rank, onClose }) {
  const textColor = getContrastTextColor(rank.appBg);
  const softText =
    textColor === '#FFFFFF' ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.65)';

  const confetti = useMemo(() => {
    const colors = [
      '#FFFFFF',
      rank.specialBorder,
      rank.accentBg,
      '#FFD166',
      '#FF6B6B',
      '#4ADE80',
    ];
    return Array.from({ length: CONFETTI_COUNT }, (_, index) => ({
      id: index,
      left: (index * 37) % 100,
      drift: ((index * 29) % 140) - 70,
      delay: (index % 10) * 0.16,
      duration: 2.6 + ((index * 13) % 12) / 10,
      spin: 480 + ((index * 71) % 480),
      width: 6 + (index % 4) * 2,
      height: 10 + (index % 3) * 4,
      color: colors[index % colors.length],
      round: index % 3 === 0,
    }));
  }, [rank]);

  return (
    <div
      className="celebration-overlay fixed inset-0 z-[75] flex items-center justify-center overflow-hidden bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {confetti.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: `${piece.left}%`,
              width: `${piece.width}px`,
              height: `${piece.height}px`,
              backgroundColor: piece.color,
              borderRadius: piece.round ? '9999px' : '2px',
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              '--drift': `${piece.drift}px`,
              '--spin': `${piece.spin}deg`,
            }}
          />
        ))}
      </div>

      <div
        className="celebration-card relative w-full max-w-sm overflow-hidden rounded-[32px] border-2 p-6 text-center"
        style={{
          background: `linear-gradient(165deg, ${shadeHex(
            rank.appBg,
            20
          )} 0%, ${rank.appBg} 55%, ${shadeHex(rank.appBg, -18)} 100%)`,
          borderColor: shadeHex(rank.appBg, 45),
          color: textColor,
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.6px)',
            backgroundSize: '26px 26px',
          }}
        />

        <div className="relative">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.32em]"
            style={{ color: softText }}
          >
            Rank Up
          </p>

          <div className="celebration-ring mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-full bg-white/25 border border-white/40">
            <div className="celebration-badge">
              <RankArtwork rankId={rank.id} className="w-20 h-20" />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight">
            Congratulations!
          </h2>
          <p className="mt-1 text-sm" style={{ color: softText }}>
            You reached
          </p>
          <p className="text-2xl font-black tracking-tight">{rank.name}</p>

          <p
            className="mx-auto mt-3 max-w-[16rem] text-xs leading-relaxed"
            style={{ color: softText }}
          >
            New theme colors and a special box shape are unlocked. Keep scoring
            to climb even higher!
          </p>

          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: rank.badgeBg,
              color: rank.badgeText,
            }}
            className="mt-5 w-full rounded-2xl py-3.5 text-base font-bold juicy-btn"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
