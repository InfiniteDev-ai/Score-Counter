import React from 'react';
import { getContrastTextColor, resolvePlayerPalette, shadeHex } from '../utils/playerHelpers';
import { MinusIcon, PencilIcon, PlusIcon, ResetIcon } from './Icons';
import { PlayerBoxFlyingAnimation } from './PlayerBoxFlyingAnimation';

function octagonShape(cut) {
  return `polygon(${cut}px 0, calc(100% - ${cut}px) 0, 100% ${cut}px, 100% calc(100% - ${cut}px), calc(100% - ${cut}px) 100%, ${cut}px 100%, 0 calc(100% - ${cut}px), 0 ${cut}px)`;
}

// Each rank gets a box silhouette inspired by its material artwork.
const SPECIAL_SHAPES = {
  bronze: { borderRadius: '10px' },
  silver: { clipPath: octagonShape(12) },
  gold: { clipPath: 'polygon(3% 0, 97% 0, 100% 100%, 0 100%)' },
  platinum: { clipPath: octagonShape(20) },
  diamond: { clipPath: octagonShape(26) },
  master: {
    clipPath:
      'polygon(0 16px, 10% 2px, 20% 16px, 30% 2px, 40% 16px, 50% 2px, 60% 16px, 70% 2px, 80% 16px, 90% 2px, 100% 16px, 100% 100%, 0 100%)',
  },
  grand_master: {
    clipPath:
      'polygon(0 16px, 16% 8px, 32% 16px, 50% 0, 68% 16px, 84% 8px, 100% 16px, 100% 100%, 0 100%)',
  },
};

const DEFAULT_SHAPE = { borderRadius: '24px' };

export function PlayerCounterCard({
  player,
  matchedSpecialWord,
  activeRank,
  compact = false,
  dense = false,
  tiny = false,
  onDelta,
  onResetPlayer,
  onOpenEdit,
  onOpenKeypad,
}) {
  const isSpecial = Boolean(matchedSpecialWord);
  const basePalette = resolvePlayerPalette(player);

  const specialCardBg = shadeHex(activeRank.appBg, 18);
  const specialBorderColor = shadeHex(specialCardBg, 40);
  const shape = SPECIAL_SHAPES[activeRank.id] || DEFAULT_SHAPE;
  const cardBackground = isSpecial ? specialCardBg : basePalette.bg;
  const headerBackground = isSpecial ? activeRank.specialHeaderBg : basePalette.header;
  const headerTextColor = isSpecial ? activeRank.specialText : basePalette.text;
  const textColor = isSpecial
    ? getContrastTextColor(specialCardBg)
    : basePalette.text;

  const scoreTextClass = tiny
    ? 'text-[clamp(2.25rem,8vh,4rem)]'
    : dense
      ? 'text-[clamp(2.75rem,9vh,5rem)]'
      : 'text-[clamp(3rem,10vh,6rem)]';
  const nameTextClass = tiny ? 'text-sm' : dense ? 'text-base' : 'text-lg';
  const headerPadClass = isSpecial
    ? tiny
      ? 'pt-3.5 pb-1.5'
      : 'pt-5 pb-2'
    : tiny
      ? 'py-1.5'
      : dense
        ? 'py-2'
        : 'py-3';
  const headerIconClass = tiny ? 'w-4 h-4' : dense ? 'w-4 h-4' : 'w-5 h-5';
  const sideBtnClass = tiny ? 'w-9' : dense ? 'w-11' : 'w-14';
  const sideIconClass = tiny ? 'w-5 h-5' : dense ? 'w-6 h-6' : 'w-8 h-8';

  const card = (
    <div
      style={{
        backgroundColor: cardBackground,
        color: textColor,
        ...(isSpecial
          ? {
              clipPath: shape.clipPath,
              borderRadius: shape.borderRadius,
            }
          : {}),
      }}
      className={
        isSpecial
          ? 'relative overflow-hidden h-full flex flex-col'
          : 'relative rounded-[24px] overflow-hidden h-full flex flex-col'
      }
    >
      {isSpecial && <PlayerBoxFlyingAnimation rankId={activeRank.id} />}
      {isSpecial && <div className="special-card-gloss" />}
      {isSpecial && <div className="special-card-sweep" />}

      <div
        style={{ backgroundColor: headerBackground, color: headerTextColor }}
        className={`relative z-10 shrink-0 flex items-center justify-between gap-1 px-2.5 ${headerPadClass}`}
      >
        <button
          type="button"
          onClick={() => onResetPlayer(player.id)}
          aria-label={`Reset ${player.name}`}
          className="shrink-0 p-1.5 rounded-full opacity-90 hover:opacity-100 hover:bg-black/15 active:scale-95 transition"
        >
          <ResetIcon className={headerIconClass} />
        </button>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          aria-label={`Edit ${player.name}`}
          className="min-w-0 flex-1 px-1 text-center"
        >
          <div className={`truncate font-medium tracking-tight ${nameTextClass}`}>
            {player.name}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          aria-label={`Edit ${player.name}`}
          className="shrink-0 p-1.5 rounded-full opacity-90 hover:opacity-100 hover:bg-black/15 active:scale-95 transition"
        >
          <PencilIcon className={headerIconClass} />
        </button>
      </div>

      <div className="relative z-10 flex-1 min-h-0 flex items-stretch px-1.5 pb-1.5">
        <button
          type="button"
          onClick={() => onDelta(player.id, -1)}
          aria-label={`Subtract 1 from ${player.name}`}
          className={`shrink-0 ${sideBtnClass} flex items-center justify-center opacity-90 hover:opacity-100 hover:bg-black/10 active:scale-95 transition rounded-2xl`}
        >
          <MinusIcon className={sideIconClass} />
        </button>

        <button
          type="button"
          onClick={() => onOpenKeypad(player.id)}
          aria-label={`Open keypad for ${player.name}, current score ${player.score}`}
          className="flex-1 min-w-0 flex items-center justify-center rounded-2xl hover:bg-black/5 active:scale-[0.99] transition"
        >
          <span
            className={`${scoreTextClass} font-normal leading-none tabular-nums tracking-tight`}
          >
            {player.score}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDelta(player.id, 1)}
          aria-label={`Add 1 to ${player.name}`}
          className={`shrink-0 ${sideBtnClass} flex items-center justify-center opacity-90 hover:opacity-100 hover:bg-black/10 active:scale-95 transition rounded-2xl`}
        >
          <PlusIcon className={sideIconClass} />
        </button>
      </div>
    </div>
  );

  if (!isSpecial) return card;

  return (
    <div
      style={{
        background: specialBorderColor,
        padding: '2px',
        clipPath: shape.clipPath,
        borderRadius: shape.borderRadius,
        '--special-glow-soft': `${specialBorderColor}66`,
        '--special-glow-strong': `${specialBorderColor}AA`,
      }}
      className="special-shape-glow relative h-full min-h-0"
    >
      {card}
    </div>
  );
}
