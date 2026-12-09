import React from 'react';
import { RankArtwork } from './RankArtwork';

const BACKGROUND_ITEMS = [
  { left: '6%', size: 54, duration: 14, delay: -2, driftX: '28px', startRot: '-14deg', endRot: '12deg', opacity: 0.22, variant: 0 },
  { left: '22%', size: 42, duration: 17, delay: -8, driftX: '-24px', startRot: '10deg', endRot: '-15deg', opacity: 0.18, variant: 1 },
  { left: '39%', size: 60, duration: 15, delay: -5, driftX: '34px', startRot: '-8deg', endRot: '18deg', opacity: 0.2, variant: 0 },
  { left: '57%', size: 46, duration: 18, delay: -11, driftX: '-30px', startRot: '15deg', endRot: '-10deg', opacity: 0.19, variant: 1 },
  { left: '74%', size: 56, duration: 13, delay: -4, driftX: '22px', startRot: '-18deg', endRot: '14deg', opacity: 0.22, variant: 0 },
  { left: '88%', size: 44, duration: 16, delay: -9, driftX: '-26px', startRot: '8deg', endRot: '-18deg', opacity: 0.18, variant: 1 },
];

export function RankFlyingBackground({ rankId }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {BACKGROUND_ITEMS.map((item, idx) => (
        <div
          key={`${rankId}-${idx}`}
          className="rank-fly-item"
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            '--drift-x': item.driftX,
            '--start-rot': item.startRot,
            '--end-rot': item.endRot,
            '--max-opacity': item.opacity,
          }}
        >
          <RankArtwork rankId={rankId} variant={item.variant} className="w-full h-full" />
        </div>
      ))}
    </div>
  );
}
