import React from 'react';
import { RANK_TIERS } from '../data/snookerConfig';
import { formatRemainingTime, getContrastTextColor, mixHex, shadeHex } from '../utils/playerHelpers';
import { RankArtwork } from './RankArtwork';

export function RankView({
  rankClicks,
  earnedRank,
  nextRank,
  activeRank,
  autoRankTheme,
  msRemainingInCycle,
  upgradedThisCycle,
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

  const base = activeRank.appBg;
  const rankInk = shadeHex(base, -55);
  const cardBg = mixHex(base, '#FFFFFF', 0.93);
  const cardBorder = mixHex(base, '#FFFFFF', 0.55);
  const panelBg = mixHex(base, '#FFFFFF', 0.88);
  const panelBorder = mixHex(base, '#FFFFFF', 0.72);
  const buttonBg = mixHex(base, '#FFFFFF', 0.85);
  const trackBg = mixHex(base, '#FFFFFF', 0.8);
  const ctaText = getContrastTextColor(base);

  return (
    <div className="space-y-4 pb-6">
      <div
        style={{
          backgroundColor: cardBg,
          borderColor: cardBorder,
          color: rankInk,
        }}
        className="rounded-3xl border p-5 space-y-4 juicy"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Current Rank</p>
            <h2 className="text-2xl font-bold">{earnedRank.name}</h2>
            <p className="text-xs opacity-75 mt-0.5">
              Background Animation: {activeRank.animationName}
            </p>
          </div>
          <div
            style={{ backgroundColor: panelBg, borderColor: panelBorder }}
            className="w-16 h-16 rounded-2xl flex items-center justify-center border"
          >
            <RankArtwork rankId={earnedRank.id} className="w-12 h-12" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div
            style={{ backgroundColor: panelBg, borderColor: panelBorder }}
            className="rounded-2xl p-3 border"
          >
            <div className="text-xs opacity-65">24h Cycle Clicks</div>
            <div className="text-xl font-bold tabular-nums mt-0.5">{rankClicks}</div>
          </div>
          <div
            style={{ backgroundColor: panelBg, borderColor: panelBorder }}
            className="rounded-2xl p-3 border"
          >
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
          <div
            style={{ backgroundColor: trackBg }}
            className="h-3.5 w-full rounded-full overflow-hidden juicy-bar"
          >
            <div
              style={{
                width: `${progressPct}%`,
                backgroundColor: base,
              }}
              className="h-full transition-all duration-300"
            />
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onUpgradeClick}
            disabled={upgradedThisCycle}
            style={{
              backgroundColor: base,
              color: ctaText,
            }}
            className="flex-1 py-3 px-4 rounded-2xl font-bold text-sm juicy-btn disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {upgradedThisCycle
              ? 'Upgrade Used — Wait for Timer'
              : 'Click to Upgrade Rank (+1)'}
          </button>
          <button
            type="button"
            onClick={onJumpNextRank}
            style={{ backgroundColor: buttonBg }}
            className="py-3 px-4 rounded-2xl font-semibold text-sm juicy-btn"
          >
            Next Rank
          </button>
        </div>
      </div>

      <div
        style={{
          backgroundColor: cardBg,
          borderColor: cardBorder,
          color: rankInk,
        }}
        className="rounded-3xl border p-4 space-y-3 juicy"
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
            style={{ backgroundColor: buttonBg }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold juicy-btn"
          >
            {autoRankTheme ? 'Manual Pick' : 'Auto Rank'}
          </button>
        </div>

        <div className="space-y-2">
          {RANK_TIERS.map((tier) => {
            const unlocked = rankClicks >= tier.minClicks;
            const isSelected = activeRank.id === tier.id;
            const swatchTextColor = getContrastTextColor(tier.appBg);
            const isLightSwatch = swatchTextColor === '#161B22';
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectRankTheme(tier.id)}
                style={{
                  backgroundColor: tier.appBg,
                  color: swatchTextColor,
                }}
                className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 border text-left juicy-chip transition ${
                  isSelected
                    ? isLightSwatch
                      ? 'border-black/60 ring-1 ring-black/35'
                      : 'border-white ring-1 ring-white/40'
                    : isLightSwatch
                      ? 'border-black/15 opacity-90 hover:opacity-100'
                      : 'border-white/15 opacity-90 hover:opacity-100'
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
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    isLightSwatch ? 'bg-black/10' : 'bg-white/10'
                  }`}
                >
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
