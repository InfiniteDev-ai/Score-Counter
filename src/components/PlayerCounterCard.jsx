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

const DEFAULT_SHAPE = { borderRadius: '26px' };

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
  const scoreTextClass = 'text-[clamp(3rem,14vh,7rem)]';
  const bodyMinHeight = dense ? 'min-h-[84px]' : compact ? 'min-h-[96px]' : 'min-h-[152px]';
  const zoneMinHeight = dense ? 'min-h-[72px]' : compact ? 'min-h-[84px]' : 'min-h-[124px]';
  const actionIconClass = dense ? 'w-5 h-5' : compact ? 'w-6 h-6' : 'w-7 h-7';
  const headerIconClass = compact ? 'w-4 h-4' : 'w-5 h-5';

  const horizontalScoreClass = tiny
    ? 'text-[clamp(1.5rem,6vh,2.75rem)]'
    : dense
      ? 'text-[clamp(2rem,8vh,3.5rem)]'
      : 'text-[clamp(2.5rem,11vh,5rem)]';
  const horizontalNameClass = tiny
    ? 'text-[11px]'
    : dense
      ? 'text-xs'
      : 'text-sm';
  const horizontalMetaClass = tiny
    ? 'text-[8px]'
    : dense
      ? 'text-[9px]'
      : 'text-[10px]';
  const horizontalSideBtnClass = tiny
    ? 'w-8'
    : dense
      ? 'w-10'
      : 'w-12';
  const horizontalSideIconClass = tiny
    ? 'w-4 h-4'
    : dense
      ? 'w-5 h-5'
      : 'w-6 h-6';
  const stripBtnClass = tiny ? 'p-0.5' : 'p-1';
  const stripIconClass = tiny ? 'w-3 h-3' : 'w-3.5 h-3.5';

  const compactRow = (
    <div className="relative z-10 flex flex-col w-full h-full">
      <div
        style={
          isSpecial
            ? {
                backgroundColor: headerBackground,
                color: headerTextColor,
              }
            : undefined
        }
        className={`shrink-0 flex items-center gap-1 ${
          isSpecial
            ? tiny
              ? 'pt-4 pb-1 px-2'
              : 'pt-5 pb-1.5 px-2.5'
            : tiny
              ? 'pt-1 pb-0.5 px-1.5'
              : 'pt-1.5 pb-1 px-2'
        }`}
      >
        <button
          type="button"
          onClick={() => onResetPlayer(player.id)}
          aria-label={`Reset ${player.name}`}
          className={`shrink-0 ${stripBtnClass} rounded-full opacity-70 hover:opacity-100 hover:bg-black/15 active:scale-95 transition`}
        >
          <ResetIcon className={stripIconClass} />
        </button>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          aria-label={`Edit ${player.name}`}
          className="min-w-0 flex-1 text-left"
        >
          <div className={`truncate font-bold tracking-tight ${horizontalNameClass}`}>
            {player.name}
          </div>
        </button>

        <span
          className={`shrink-0 opacity-65 font-medium tabular-nums ${horizontalMetaClass}`}
        >
          B {player.currentBreak} · H {player.highestBreak}
          {isSpecial && !tiny ? ` · ${matchedSpecialWord}` : ''}
        </span>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          aria-label={`Edit ${player.name}`}
          className={`shrink-0 ${stripBtnClass} rounded-full opacity-70 hover:opacity-100 hover:bg-black/15 active:scale-95 transition`}
        >
          <PencilIcon className={stripIconClass} />
        </button>
      </div>

      <div className="flex-1 min-h-0 flex items-stretch gap-1 px-1.5 pb-1.5 pt-0.5">
        <button
          type="button"
          onClick={() => onDelta(player.id, -1)}
          aria-label={`Subtract 1 from ${player.name}`}
          className={`shrink-0 ${horizontalSideBtnClass} h-full flex items-center justify-center rounded-2xl bg-black/10 opacity-80 hover:opacity-100 hover:bg-black/20 active:scale-95 transition`}
        >
          <MinusIcon className={horizontalSideIconClass} />
        </button>

        <button
          type="button"
          onClick={() => onOpenKeypad(player.id)}
          aria-label={`Open keypad for ${player.name}, current score ${player.score}`}
          className="flex-1 min-w-0 h-full flex items-center justify-center rounded-2xl hover:bg-black/10 active:scale-[0.99] transition"
        >
          <span
            className={`${horizontalScoreClass} font-bold leading-none tabular-nums tracking-tight score-pop`}
          >
            {player.score}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDelta(player.id, 1)}
          aria-label={`Add 1 to ${player.name}`}
          className={`shrink-0 ${horizontalSideBtnClass} h-full flex items-center justify-center rounded-2xl bg-black/10 opacity-80 hover:opacity-100 hover:bg-black/20 active:scale-95 transition`}
        >
          <PlusIcon className={horizontalSideIconClass} />
        </button>
      </div>
    </div>
  );

  const card = (
    <div
      style={{
        backgroundColor: cardBackground,
        color: textColor,
        border: isSpecial ? 'none' : '3px solid rgba(255,255,255,0.45)',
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
          : 'relative rounded-[26px] overflow-hidden juicy transition-all duration-300 h-full flex flex-col'
      }
    >
      {isSpecial && <PlayerBoxFlyingAnimation rankId={activeRank.id} />}
      {isSpecial && <div className="special-card-gloss" />}
      {isSpecial && <div className="special-card-sweep" />}

      {compact ? (
        compactRow
      ) : (
        <>
      <div
        style={{ backgroundColor: headerBackground, color: headerTextColor }}
        className={`relative z-10 shrink-0 flex items-center justify-between border-b border-white/15 ${
          compact ? 'px-2' : 'px-4'
        } ${
          isSpecial
            ? compact
              ? 'pt-4 pb-2'
              : 'pt-5 pb-3'
            : compact
              ? 'py-2'
              : 'py-3'
        }`}
      >
        <button
          type="button"
          onClick={() => onResetPlayer(player.id)}
          title="Reset player score"
          className={`${
            compact ? 'p-1' : 'p-1.5'
          } rounded-full hover:bg-black/15 active:scale-95 transition`}
        >
          <ResetIcon className={headerIconClass} />
        </button>

        <div className={`flex items-center ${compact ? 'gap-1' : 'gap-2'} min-w-0`}>
          <span
            className={`font-semibold tracking-tight truncate ${
              compact ? 'text-sm' : 'text-base'
            }`}
          >
            {player.name}
          </span>
          {isSpecial && !compact && (
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-black/30 text-white border border-white/25">
              {matchedSpecialWord} · {activeRank.name}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenEdit(player.id)}
          title="Edit player name or color"
          className={`${
            compact ? 'p-1' : 'p-1.5'
          } rounded-full hover:bg-black/15 active:scale-95 transition`}
        >
          <PencilIcon className={headerIconClass} />
        </button>
      </div>

      <div
        className={`relative z-10 grid grid-cols-5 items-center flex-1 ${bodyMinHeight} ${
          compact ? 'px-1.5 py-2' : 'px-3 py-4'
        }`}
      >
        <button
          type="button"
          onClick={() => onDelta(player.id, -1)}
          aria-label={`Subtract 1 from ${player.name}`}
          className={`col-span-1 h-full ${zoneMinHeight} flex items-center justify-center rounded-2xl opacity-75 hover:opacity-100 hover:bg-black/10 active:scale-95 transition`}
        >
          <MinusIcon className={actionIconClass} />
        </button>

        <button
          type="button"
          onClick={() => onOpenKeypad(player.id)}
          aria-label={`Open keypad for ${player.name}, current score ${player.score}`}
          className={`col-span-3 h-full ${zoneMinHeight} flex flex-col items-center justify-center rounded-2xl hover:bg-black/10 active:scale-[0.99] transition`}
        >
          <span
            className={`${scoreTextClass} font-bold leading-none tabular-nums tracking-tight score-pop`}
          >
            {player.score}
          </span>
          <span
            className={`${
              compact ? 'mt-1 text-[10px] leading-tight' : 'mt-2 text-xs'
            } font-medium opacity-75`}
          >
            Break: {player.currentBreak} · High: {player.highestBreak}
            {!compact && ' · Tap for keypad'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDelta(player.id, 1)}
          aria-label={`Add 1 to ${player.name}`}
          className={`col-span-1 h-full ${zoneMinHeight} flex items-center justify-center rounded-2xl opacity-75 hover:opacity-100 hover:bg-black/10 active:scale-95 transition`}
        >
          <PlusIcon className={actionIconClass} />
        </button>
      </div>
        </>
      )}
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
