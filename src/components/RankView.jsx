import React from 'react';
import { RANK_TIERS } from '../data/snookerConfig';
import { formatRemainingTime } from '../utils/playerHelpers';
import { RankArtwork } from './RankArtwork';

export function RankView({
  rankClicks,
  earnedRank,
  nextRank,
  activeRank,
  autoRankTheme,
  msRemainingInCycle,
  onUpgradeClick,
  onJumpNextRank,
  onToggleAutoTheme,
  onSelectRankTheme,
}) {
  const progressPct = nextRank
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((rankClicks - earnedRank.minClicks) /
              (nextRank.minClicks - earnedRank.minClicks)) *
              100
          )
        )
      )
    : 100;

  return (
    <div className="space-y-4 pb-6">
      <div
        style={{
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="rounded-3xl border p-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Current Rank</p>
            <h2 className="text-2xl font-bold">{earnedRank.name}</h2>
            <p className="text-xs opacity-75 mt-0.5">
              Background Animation: {activeRank.animationName}
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-black/35 flex items-center justify-center border border-white/10">
            <RankArtwork rankId={earnedRank.id} className="w-12 h-12" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-black/35 p-3 border border-white/10">
            <div className="text-xs opacity-65">24h Cycle Clicks</div>
            <div className="text-xl font-bold tabular-nums mt-0.5">{rankClicks}</div>
          </div>
          <div className="rounded-2xl bg-black/35 p-3 border border-white/10">
            <div className="text-xs opacity-65">24h Cycle Reset In</div>
            <div className="text-base font-bold tabular-nums mt-1">
              {formatRemainingTime(msRemainingInCycle)}
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs opacity-75 mb-1">
            <span>
              {nextRank
                ? `${Math.max(0, nextRank.minClicks - rankClicks)} clicks to ${nextRank.name}`
                : 'Peak Rank Reached'}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-black/45 overflow-hidden">
            <div
              style={{
                width: `${progressPct}%`,
                backgroundColor: activeRank.accentBg,
              }}
              className="h-full transition-all duration-300"
            />
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onUpgradeClick}
            style={{
              backgroundColor: activeRank.accentBg,
              color: activeRank.accentText,
            }}
            className="flex-1 py-3 px-4 rounded-2xl font-bold text-sm active:scale-[0.99] transition"
          >
            Click to Upgrade Rank (+1)
          </button>
          <button
            type="button"
            onClick={onJumpNextRank}
            className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 font-semibold text-sm transition"
          >
            Next Rank
          </button>
        </div>
      </div>

      <div
        style={{
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="rounded-3xl border p-4 space-y-3"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm">Full-App Rank Themes</h3>
            <p className="text-xs opacity-70">
              {autoRankTheme
                ? 'Auto-matching your earned rank'
                : `Manual theme: ${activeRank.name}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleAutoTheme}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
          >
            {autoRankTheme ? 'Manual Pick' : 'Auto Rank'}
          </button>
        </div>

        <div className="space-y-2">
          {RANK_TIERS.map((tier) => {
            const unlocked = rankClicks >= tier.minClicks;
            const isSelected = activeRank.id === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectRankTheme(tier.id)}
                style={{ backgroundColor: tier.appBg }}
                className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 border text-left transition ${
                  isSelected ? 'border-white ring-1 ring-white/40' : 'border-white/15 opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <RankArtwork rankId={tier.id} className="w-8 h-8" />
                  <div>
                    <div className="text-sm font-bold">{tier.name}</div>
                    <div className="text-[11px] opacity-75">
                      {tier.minClicks} clicks · {tier.animationName}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10">
                  {unlocked ? 'Unlocked' : `${tier.minClicks} needed`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
