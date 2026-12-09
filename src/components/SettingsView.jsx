import React, { useState } from 'react';

export function SettingsView({
  activeRank,
  specialWords,
  onAddSpecialWord,
  onRemoveSpecialWord,
  onSimulateNext24Hours,
  onResetAllScores,
  onResetRankProgress,
}) {
  const [newWord, setNewWord] = useState('');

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
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="rounded-3xl border p-4 space-y-3"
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
            className="flex-1 rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none"
          />
          <button
            type="submit"
            style={{
              backgroundColor: activeRank.accentBg,
              color: activeRank.accentText,
            }}
            className="px-4 py-2 rounded-xl text-sm font-bold"
          >
            Add
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {specialWords.map((word) => (
            <span
              key={word}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold"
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
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="rounded-3xl border p-4 space-y-2.5"
      >
        <h3 className="font-bold text-sm">Match & Cycle Tools</h3>

        <button
          type="button"
          onClick={onSimulateNext24Hours}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-left text-sm font-semibold"
        >
          Start New 24h Rank Cycle (Reset Daily Clicks)
        </button>

        <button
          type="button"
          onClick={onResetAllScores}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-left text-sm font-semibold"
        >
          Reset All Player Scores
        </button>

        <button
          type="button"
          onClick={onResetRankProgress}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-red-500/20 border border-red-400/30 text-red-200 hover:bg-red-500/30 text-left text-sm font-semibold"
        >
          Reset Rank Back to Bronze (0 Clicks)
        </button>
      </div>
    </div>
  );
}
