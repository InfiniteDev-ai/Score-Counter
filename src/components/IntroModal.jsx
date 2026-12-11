import React, { useState } from 'react';
import { RankArtwork } from './RankArtwork';
import { getContrastTextColor } from '../utils/playerHelpers';

const BALLS = [
  { color: '#D62828', delay: '0s' },
  { color: '#F4D03F', delay: '0.12s' },
  { color: '#2E9E5B', delay: '0.24s' },
  { color: '#8B5A2B', delay: '0.36s' },
  { color: '#2F6FED', delay: '0.48s' },
  { color: '#E86AA6', delay: '0.6s' },
  { color: '#1B1B1B', delay: '0.72s' },
];

const TIPS = [
  'Tap − or + to change a player score.',
  'Tap the big score to open the keypad and add breaks.',
  'Upgrade your rank to unlock new themes and special boxes.',
];

export function IntroModal({ activeRank, onClose }) {
  const [remember, setRemember] = useState(false);
  const accentText = getContrastTextColor(activeRank.appBg);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={() => onClose(remember)}
    >
      <div
        className="intro-card relative w-full max-w-sm rounded-[30px] overflow-hidden border border-white/12 bg-[#17191F] text-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-45"
          style={{
            background: `radial-gradient(120% 100% at 50% -25%, ${activeRank.appBg}, transparent 70%)`,
          }}
        />

        <div className="relative px-6 pt-7 pb-6 text-center">
          <div className="flex items-end justify-center gap-1.5 mb-4">
            {BALLS.map((ball, index) => (
              <span
                key={ball.color}
                className={`intro-ball rounded-full shadow-lg ${
                  index === 0 ? 'w-5 h-5' : 'w-4 h-4'
                }`}
                style={{
                  backgroundColor: ball.color,
                  animationDelay: ball.delay,
                  boxShadow: 'inset -1px -2px 3px rgba(0,0,0,0.35), 0 3px 6px rgba(0,0,0,0.4)',
                }}
              />
            ))}
          </div>

          <h1 className="text-2xl font-black tracking-tight">Snooker Score Counter</h1>
          <p className="text-xs text-white/60 mt-1">
            Score frames, build breaks, climb the ranks.
          </p>

          <div className="mt-5 space-y-2 text-left">
            {TIPS.map((tip, index) => (
              <div
                key={tip}
                className="flex items-start gap-2.5 rounded-2xl bg-white/5 border border-white/10 px-3 py-2"
              >
                <span
                  className="shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold"
                  style={{
                    backgroundColor: activeRank.appBg,
                    color: accentText,
                  }}
                >
                  {index + 1}
                </span>
                <span className="text-xs text-white/75 leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-white/5 border border-white/10 px-3 py-2">
            <RankArtwork rankId={activeRank.id} className="w-8 h-8" />
            <span className="text-xs text-white/55">Current rank</span>
            <span
              className="text-sm font-bold"
              style={{ color: activeRank.specialBorder }}
            >
              {activeRank.name}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onClose(remember)}
            style={{
              backgroundColor: activeRank.appBg,
              color: accentText,
            }}
            className="mt-5 w-full py-3.5 rounded-2xl font-bold text-base juicy-btn"
          >
            Let&apos;s Play
          </button>

          <button
            type="button"
            onClick={() => setRemember((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-2 text-[11px] text-white/55 hover:text-white/85 transition"
          >
            <span
              className={`w-4 h-4 rounded-md border flex items-center justify-center text-[10px] ${
                remember
                  ? 'bg-white text-black border-white'
                  : 'border-white/30'
              }`}
            >
              {remember ? '✓' : ''}
            </span>
            Don&apos;t show this at launch
          </button>
        </div>
      </div>
    </div>
  );
}
