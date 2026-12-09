import React from 'react';
import { resolvePlayerPalette } from '../utils/playerHelpers';
import { MinusIcon, PencilIcon, PlusIcon, ResetIcon } from './Icons';
import { PlayerBoxFlyingAnimation } from './PlayerBoxFlyingAnimation';

export function PlayerCounterCard({
  player,
  matchedSpecialWord,
  activeRank,
  onDelta,
  onResetPlayer,
  onOpenEdit,
  onOpenKeypad,
}) {
  const isSpecial = Boolean(matchedSpecialWord);
  const basePalette = resolvePlayerPalette(player);

  const cardBackground = isSpecial ? activeRank.specialBoxGradient : basePalette.bg;
  const headerBackground = isSpecial ? activeRank.specialHeaderBg : basePalette.header;
  const textColor = isSpecial ? activeRank.specialText : basePalette.text;
  const borderStyle = isSpecial
    ? `2px solid ${activeRank.specialBorder}`
    : '1px solid rgba(255,255,255,0.08)';

  return (
    <div
      style={{
        background: cardBackground,
        color: textColor,
        border: borderStyle,
      }}
      className={`relative rounded-[26px] overflow-hidden shadow-lg transition-all duration-300 ${
        isSpecial ? 'special-card-active' : ''
      }`}
    >
      {isSpecial && <PlayerBoxFlyingAnimation rankId={activeRank.id} />}
      {isSpecial && <div className="special-card-sweep" />}

      <div
        style={{ backgroundColor: headerBackground, color: textColor }}
        className="relative z-10 flex items-center justify-between px-4 py-3"
      >
        <button
          type="button"
          onClick={() => onResetPlayer(player.id)}
          title="Reset player score"
          className="p-1.5 rounded-full hover:bg-black/15 active:scale-95 transition"
        >
          <ResetIcon className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-base tracking-tight truncate">
            {player.name}
          </span>
          {isSpecial && (
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-black/30 text-white border border-white/25">
              {matchedSpecialWord} · {activeRank.name}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          title="Edit player name or color"
          className="p-1.5 rounded-full hover:bg-black/15 active:scale-95 transition"
        >
          <PencilIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-5 items-center min-h-[152px] px-3 py-4">
        <button
          type="button"
          onClick={() => onDelta(player.id, -1)}
          aria-label={`Subtract 1 from ${player.name}`}
          className="col-span-1 h-full min-h-[124px] flex items-center justify-center rounded-2xl opacity-75 hover:opacity-100 hover:bg-black/10 active:scale-95 transition"
        >
          <MinusIcon className="w-7 h-7" />
        </button>

        <button
          type="button"
          onClick={() => onOpenKeypad(player.id)}
          aria-label={`Open keypad for ${player.name}, current score ${player.score}`}
          className="col-span-3 h-full min-h-[124px] flex flex-col items-center justify-center rounded-2xl hover:bg-black/10 active:scale-[0.99] transition"
        >
          <span className="text-6xl font-bold leading-none tabular-nums tracking-tight">
            {player.score}
          </span>
          <span className="mt-2 text-xs font-medium opacity-75">
            Break: {player.currentBreak} · High: {player.highestBreak} · Tap for keypad
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDelta(player.id, 1)}
          aria-label={`Add 1 to ${player.name}`}
          className="col-span-1 h-full min-h-[124px] flex items-center justify-center rounded-2xl opacity-75 hover:opacity-100 hover:bg-black/10 active:scale-95 transition"
        >
          <PlusIcon className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
