import React from 'react';
import { RankArtwork } from './RankArtwork';

const BOX_PARTICLES = [
  { left: '10%', size: 34, duration: 4.8, delay: -0.6, driftX: '14px', startRot: '-16deg', endRot: '14deg', opacity: 0.42, variant: 0 },
  { left: '36%', size: 28, duration: 5.6, delay: -2.4, driftX: '-14px', startRot: '12deg', endRot: '-14deg', opacity: 0.36, variant: 1 },
  { left: '64%', size: 36, duration: 4.5, delay: -1.5, driftX: '16px', startRot: '-12deg', endRot: '18deg', opacity: 0.44, variant: 0 },
  { left: '84%', size: 30, duration: 5.2, delay: -3.2, driftX: '-12px', startRot: '15deg', endRot: '-12deg', opacity: 0.38, variant: 1 },
];

export function PlayerBoxFlyingAnimation({ rankId }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {BOX_PARTICLES.map((p, i) => (
        <div
          key={`${rankId}-box-${i}`}
          className="box-fly-item"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--box-drift-x': p.driftX,
            '--box-start-rot': p.startRot,
            '--box-end-rot': p.endRot,
            '--box-opacity': p.opacity,
          }}
        >
          <RankArtwork rankId={rankId} variant={p.variant} className="w-full h-full" />
        </div>
      ))}
    </div>
  );
}
