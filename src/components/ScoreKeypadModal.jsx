import React, { useState } from 'react';
import { SNOOKER_BALLS } from '../data/snookerConfig';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['C', '0', '⌫'],
];

export function ScoreKeypadModal({ player, activeRank, onClose, onApplyDelta }) {
  const [inputValue, setInputValue] = useState('');

  if (!player) return null;

  const typedAmount = parseInt(inputValue, 10) || 0;

  function handleKeyPress(key) {
    if (key === 'C') {
      setInputValue('');
      return;
    }
    if (key === '⌫') {
      setInputValue((prev) => prev.slice(0, -1));
      return;
    }
    setInputValue((prev) => (prev.length >= 4 ? prev : `${prev}${key}`));
  }

  function handleCommit(sign) {
    const delta = sign * typedAmount;
    if (delta === 0) return;
    onApplyDelta(player.id, delta);
    setInputValue('');
    onClose();
  }

  function handleQuickBall(points) {
    onApplyDelta(player.id, points);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs p-3"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="w-full max-w-md rounded-3xl border p-4 text-white juicy"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Player Keypad</p>
            <h3 className="text-lg font-bold">
              {player.name}{' '}
              <span className="ml-2 text-sm font-semibold opacity-80">
                Score: {player.score}
              </span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium juicy-btn"
          >
            Done
          </button>
        </div>

        <div className="mb-3">
          <p className="text-xs opacity-70 mb-1.5">Quick Snooker Balls</p>
          <div className="grid grid-cols-7 gap-1.5">
            {SNOOKER_BALLS.map((ball) => (
              <button
                key={ball.label}
                type="button"
                onClick={() => handleQuickBall(ball.value)}
                className="py-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-center transition juicy-chip"
              >
                <div className="text-xs font-bold">{ball.pointsText}</div>
                <div className="text-[10px] opacity-70">{ball.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-black/45 border border-white/10 px-4 py-3 mb-3">
          <span className="text-xs uppercase tracking-wider opacity-60">Custom Value</span>
          <span className="text-2xl font-bold tabular-nums">{inputValue || '0'}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          {KEYPAD_ROWS.flat().map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleKeyPress(key)}
              className="h-12 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-lg font-semibold transition juicy-chip"
            >
              {key}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={typedAmount === 0}
            onClick={() => handleCommit(-1)}
            className="py-3 rounded-2xl bg-red-500/25 border border-red-400/40 text-red-200 font-semibold disabled:opacity-35 hover:bg-red-500/35 transition juicy-btn"
          >
            − Minus {typedAmount || 0}
          </button>
          <button
            type="button"
            disabled={typedAmount === 0}
            onClick={() => handleCommit(1)}
            style={{
              backgroundColor: activeRank.accentBg,
              color: activeRank.accentText,
            }}
            className="py-3 rounded-2xl font-bold disabled:opacity-35 transition juicy-btn"
          >
            + Add {typedAmount || 0}
          </button>
        </div>
      </div>
    </div>
  );
}
