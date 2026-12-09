import React, { useEffect, useState } from 'react';

export function TimerView({ activeRank }) {
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);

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
        backgroundColor: activeRank.surfaceBg,
        borderColor: activeRank.surfaceBorder,
      }}
      className="rounded-3xl border p-6 text-center space-y-5"
    >
      <div>
        <p className="text-xs uppercase tracking-wider opacity-70">Snooker Shot Clock</p>
        <h2 className="text-xl font-bold mt-1">Shot Timer</h2>
      </div>

      <div className="text-6xl font-bold tabular-nums py-4">{seconds}s</div>

      <div className="grid grid-cols-3 gap-2">
        {[15, 30, 45].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setRunning(false);
              setSeconds(preset);
            }}
            className="py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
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
            backgroundColor: activeRank.accentBg,
            color: activeRank.accentText,
          }}
          className="flex-1 py-3 rounded-2xl font-bold text-sm"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSeconds(30);
          }}
          className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-sm font-semibold"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
