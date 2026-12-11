import React, { useEffect, useState } from 'react';
import { getRankSurfacePalette } from '../utils/playerHelpers';

export function TimerView({ activeRank }) {
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const palette = getRankSurfacePalette(activeRank);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div
      style={{
        backgroundColor: palette.cardBg,
        borderColor: palette.cardBorder,
        color: palette.ink,
      }}
      className="rounded-3xl border p-6 text-center space-y-5 juicy"
    >
      <div>
        <p className="text-xs uppercase tracking-wider opacity-70">Snooker Shot Clock</p>
        <h2 className="text-xl font-bold mt-1">Shot Timer</h2>
      </div>

      <div className="text-6xl font-bold tabular-nums py-4 score-pop">{seconds}s</div>

      <div className="grid grid-cols-3 gap-2">
        {[15, 30, 45].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setRunning(false);
              setSeconds(preset);
            }}
            style={{
              backgroundColor: palette.panelBg,
              borderColor: palette.panelBorder,
            }}
            className="py-2 rounded-xl border hover:brightness-95 text-xs font-semibold juicy-btn"
          >
            {preset}s
          </button>
        ))}
      </div>

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          style={{
            backgroundColor: palette.base,
            color: palette.ctaText,
          }}
          className="flex-1 py-3 rounded-2xl font-bold text-sm juicy-btn"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSeconds(30);
          }}
          style={{
            backgroundColor: palette.buttonBg,
            borderColor: palette.panelBorder,
          }}
          className="px-4 py-3 rounded-2xl border hover:brightness-95 text-sm font-semibold juicy-btn"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
