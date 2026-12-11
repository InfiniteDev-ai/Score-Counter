import React, { useState } from 'react';
import { getRankSurfacePalette } from '../utils/playerHelpers';

export function SettingsView({
  activeRank,
  specialWords,
  onAddSpecialWord,
  onRemoveSpecialWord,
  onSimulateNext24Hours,
  onResetAllScores,
  onResetRankProgress,
  onShowIntro,
}) {
  const [newWord, setNewWord] = useState('');
  const palette = getRankSurfacePalette(activeRank);

  function handleAddWord(e) {
    e.preventDefault();
    const cleaned = newWord.trim().toUpperCase();
    if (!cleaned) return;
    onAddSpecialWord(cleaned);
    setNewWord('');
  }

  return (
    <div className="space-y-4 pb-6">
      <div
        style={{
          backgroundColor: palette.cardBg,
          borderColor: palette.cardBorder,
          color: palette.ink,
        }}
        className="rounded-3xl border p-4 space-y-3 juicy"
      >
        <div>
          <h3 className="font-bold text-sm">Special Trigger Words</h3>
          <p className="text-xs opacity-70">
            Using one of these words in a player name animates their box with rank colors & flying items.
          </p>
        </div>

        <form onSubmit={handleAddWord} className="flex gap-2">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Add word (e.g. ACE)"
            style={{
              backgroundColor: palette.panelBg,
              borderColor: palette.panelBorder,
              color: palette.ink,
            }}
            className="flex-1 rounded-xl border px-3 py-2 text-sm placeholder:opacity-50 focus:outline-none"
          />
          <button
            type="submit"
            style={{
              backgroundColor: palette.base,
              color: palette.ctaText,
            }}
            className="px-4 py-2 rounded-xl text-sm font-bold juicy-btn"
          >
            Add
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {specialWords.map((word) => (
            <span
              key={word}
              style={{
                backgroundColor: palette.panelBg,
                borderColor: palette.panelBorder,
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold juicy-chip"
            >
              {word}
              <button
                type="button"
                onClick={() => onRemoveSpecialWord(word)}
                aria-label={`Remove ${word}`}
                className="opacity-70 hover:opacity-100"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          backgroundColor: palette.cardBg,
          borderColor: palette.cardBorder,
          color: palette.ink,
        }}
        className="rounded-3xl border p-4 space-y-2.5 juicy"
      >
        <h3 className="font-bold text-sm">Match & Cycle Tools</h3>

        <button
          type="button"
          onClick={onSimulateNext24Hours}
          style={{
            backgroundColor: palette.buttonBg,
            borderColor: palette.panelBorder,
          }}
          className="w-full py-2.5 px-3.5 rounded-2xl border text-left text-sm font-semibold juicy-btn"
        >
          Start New 24h Rank Cycle (Reset Daily Clicks)
        </button>

        <button
          type="button"
          onClick={onResetAllScores}
          style={{
            backgroundColor: palette.buttonBg,
            borderColor: palette.panelBorder,
          }}
          className="w-full py-2.5 px-3.5 rounded-2xl border text-left text-sm font-semibold juicy-btn"
        >
          Reset All Player Scores
        </button>

        <button
          type="button"
          onClick={onShowIntro}
          style={{
            backgroundColor: palette.buttonBg,
            borderColor: palette.panelBorder,
          }}
          className="w-full py-2.5 px-3.5 rounded-2xl border text-left text-sm font-semibold juicy-btn"
        >
          Show App Intro Again
        </button>

        <a
          href="./privacy.html"
          target="_blank"
          rel="noreferrer"
          style={{
            backgroundColor: palette.buttonBg,
            borderColor: palette.panelBorder,
          }}
          className="block w-full py-2.5 px-3.5 rounded-2xl border text-left text-sm font-semibold juicy-btn"
        >
          Privacy Policy
        </a>

        <button
          type="button"
          onClick={onResetRankProgress}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-red-500/15 border border-red-500/35 text-red-700 hover:bg-red-500/25 text-left text-sm font-semibold juicy-btn"
        >
          Reset Rank Back to Bronze (0 Clicks)
        </button>
      </div>
    </div>
  );
}
