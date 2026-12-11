import React, { useEffect, useState } from 'react';
import { PLAYER_COLOR_PALETTE } from '../data/snookerConfig';
import { resolvePlayerPalette } from '../utils/playerHelpers';

export function PlayerFormModal({
  mode,
  player,
  activeRank,
  specialWords,
  onClose,
  onAddPlayer,
  onSaveEdit,
  onDeletePlayer,
}) {
  const [name, setName] = useState('');
  const [colorIndex, setColorIndex] = useState(0);
  const [customColor, setCustomColor] = useState('#1B78B8');
  const [useCustomColor, setUseCustomColor] = useState(false);

  useEffect(() => {
    if (mode === 'edit' && player) {
      setName(player.name);
      setColorIndex(player.colorIndex || 0);
      if (player.customColor) {
        setUseCustomColor(true);
        setCustomColor(player.customColor);
      } else {
        setUseCustomColor(false);
        const paletteItem =
          PLAYER_COLOR_PALETTE[(player.colorIndex || 0) % PLAYER_COLOR_PALETTE.length];
        setCustomColor(paletteItem.bg);
      }
    } else {
      const randomIdx = Math.floor(Math.random() * PLAYER_COLOR_PALETTE.length);
      setName('');
      setColorIndex(randomIdx);
      setUseCustomColor(false);
      setCustomColor(PLAYER_COLOR_PALETTE[randomIdx].bg);
    }
  }, [mode, player]);

  if (!mode) return null;

  function handleRandomColor() {
    const nextIdx = Math.floor(Math.random() * PLAYER_COLOR_PALETTE.length);
    setUseCustomColor(false);
    setColorIndex(nextIdx);
    setCustomColor(PLAYER_COLOR_PALETTE[nextIdx].bg);
  }

  function handleToggleWord(word) {
    const trimmed = name.trim();
    const upper = trimmed.toUpperCase();
    if (upper.includes(word.toUpperCase())) {
      const cleaned = trimmed
        .replace(new RegExp(`\b${word}\b`, 'gi'), '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      setName(cleaned);
    } else {
      setName(trimmed ? `${trimmed} ${word}` : word);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const finalName = name.trim() || 'Player';
    const payload = {
      name: finalName,
      colorIndex,
      customColor: useCustomColor ? customColor : null,
    };
    if (mode === 'add') {
      onAddPlayer(payload);
    } else if (mode === 'edit' && player) {
      onSaveEdit(player.id, payload);
    }
    onClose();
  }

  const previewPalette = resolvePlayerPalette({
    colorIndex,
    customColor: useCustomColor ? customColor : null,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: activeRank.surfaceBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="w-full max-w-md rounded-3xl border p-5 text-white space-y-4 juicy"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">
            {mode === 'add' ? 'Add Player' : 'Edit Player'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-sm opacity-75 hover:opacity-100"
          >
            Cancel
          </button>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider opacity-75 mb-1.5">
            Player Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex or KING Alex"
            className="w-full rounded-2xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/35 focus:outline-none"
            autoFocus
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider opacity-75 mb-1.5">
            Special Words (Animates Card by Rank)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {specialWords.map((word) => {
              const active = name.toUpperCase().includes(word.toUpperCase());
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => handleToggleWord(word)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition juicy-chip ${
                    active
                      ? 'bg-white text-black border-white'
                      : 'bg-white/10 text-white/85 border-white/15 hover:bg-white/20'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs uppercase tracking-wider opacity-75">Card Color</span>
            <button
              type="button"
              onClick={handleRandomColor}
              className="text-xs font-semibold underline opacity-85 hover:opacity-100"
            >
              Random Color
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2 mb-2.5">
            {PLAYER_COLOR_PALETTE.map((swatch, idx) => {
              const selected = !useCustomColor && colorIndex === idx;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => {
                    setUseCustomColor(false);
                    setColorIndex(idx);
                  }}
                  style={{ backgroundColor: swatch.bg }}
                  title={swatch.name}
                  className={`h-9 rounded-xl border-2 transition ${
                    selected ? 'border-white scale-105' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                />
              );
            })}
          </div>

          <label className="flex items-center justify-between rounded-2xl bg-black/35 px-3 py-2 text-xs">
            <span>Custom Hex Shade</span>
            <input
              type="color"
              value={customColor}
              onChange={(e) => {
                setUseCustomColor(true);
                setCustomColor(e.target.value);
              }}
              className="w-8 h-6 rounded cursor-pointer bg-transparent border-0"
            />
          </label>
        </div>

        <div
          style={{ backgroundColor: previewPalette.bg, color: previewPalette.text }}
          className="rounded-2xl px-4 py-2.5 text-sm font-semibold flex items-center justify-between"
        >
          <span>{name.trim() || 'Preview Player'}</span>
          <span className="text-xs opacity-80">Color Preview</span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          {mode === 'edit' && player ? (
            <button
              type="button"
              onClick={() => {
                onDeletePlayer(player.id);
                onClose();
              }}
              className="px-4 py-2.5 rounded-2xl bg-red-500/20 text-red-200 border border-red-400/30 text-sm font-semibold hover:bg-red-500/30 juicy-btn"
            >
              Delete
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            style={{
              backgroundColor: activeRank.accentBg,
              color: activeRank.accentText,
            }}
            className="px-5 py-2.5 rounded-2xl text-sm font-bold juicy-btn"
          >
            {mode === 'add' ? 'Add Player' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
