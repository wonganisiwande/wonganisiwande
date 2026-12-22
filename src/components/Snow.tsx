import type { CSSProperties } from 'react';

// Light snowfall for the loading screen and the phone menu. Positions come from
// the index, so nothing jumps between renders. Only transform and opacity move
// (animated blur draws coloured hairlines on some phones). Still for anyone who
// prefers reduced motion.
const Arms = () => (
  <>
    {[0, 60, 120].map(a => (
      <path key={a} transform={`rotate(${a} 12 12)`} d="M12 2v20M9 4.5l3 3 3-3M9 19.5l3-3 3 3" />
    ))}
  </>
);

// Where each flying flake leaves the screen, and when it sets off.
const FLIGHTS = [
  { x: '-38vw', y: '-34vh', delay: 0 },
  { x: '40vw', y: '26vh', delay: 0.35 },
  { x: '-30vw', y: '38vh', delay: 0.7 },
  { x: '34vw', y: '-40vh', delay: 1.05 }
];

export default function Snow({ count = 24, flying = false }: { count?: number; flying?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const r = (n: number) => ((i + 1) * n) % 1;
        const size = i % 4 === 0 ? 12 + r(0.37) * 8 : 3 + r(0.53) * 3;
        const dur = 7 + r(0.71) * 6;
        const style = {
          left: `${r(0.618) * 100}%`,
          width: size,
          height: size,
          animationDuration: `${dur}s`,
          animationDelay: `-${r(0.83) * dur}s`,
          '--drift': `${(r(0.29) - 0.5) * 60}px`
        } as CSSProperties;
        return i % 4 === 0 ? (
          <svg key={i} viewBox="0 0 24 24" className="snowflake" style={style} fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
            <Arms />
          </svg>
        ) : (
          <span key={i} className="snowflake rounded-full bg-current" style={style} />
        );
      })}
      {flying &&
        FLIGHTS.map((f, i) => (
          <svg
            key={`fly-${i}`}
            viewBox="0 0 24 24"
            className="snowflake-fly"
            style={{ '--x': f.x, '--y': f.y, animationDelay: `${f.delay}s` } as CSSProperties}
            fill="none"
            stroke="currentColor"
            strokeWidth={0.7}
            strokeLinecap="round"
          >
            <Arms />
          </svg>
        ))}
    </div>
  );
}
