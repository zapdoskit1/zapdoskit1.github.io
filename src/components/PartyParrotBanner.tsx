import { useEffect, useState } from 'react';

const PARROT_FRAMES: readonly string[] = [
  [
    '     .---.      ',
    '    / o  o\\     ',
    '   |   >   |    ',
    '   |  \\__/ |    ',
    '  /         \\   ',
    ' /  /|   |\\  \\  ',
    '   / |___| \\    ',
    '      | |       ',
    '     _/_\\_      ',
  ].join('\n'),
  [
    '      .---.     ',
    '     / o  o\\    ',
    '    |   >   |   ',
    '    |  \\__/ |   ',
    '   /         \\  ',
    '  | /|   |\\  |  ',
    '    \\|___| /    ',
    '      / \\       ',
    '     _/ \\_      ',
  ].join('\n'),
  [
    '       .---.    ',
    '      / o  o\\   ',
    '     |   >   |  ',
    '     |  \\__/ |  ',
    '    /         \\ ',
    '   / |   |\\   \\ ',
    '     |___| \\    ',
    '      | |       ',
    '     _/_\\_      ',
  ].join('\n'),
  [
    '      .---.     ',
    '     / ^  ^\\    ',
    '    |   >   |   ',
    '    |  \\__/ |   ',
    '   /         \\  ',
    '  / /|   |\\ \\   ',
    '    /|___|\\     ',
    '      \\ /       ',
    '     _/ \\_      ',
  ].join('\n'),
  [
    '    .---.       ',
    '   / o  o\\      ',
    '  |   >   |     ',
    '  |  \\__/ |     ',
    ' /         \\    ',
    ' |  /|   |\\ |   ',
    '    \\|___| /    ',
    '      | |       ',
    '     _/_\\_      ',
  ].join('\n'),
  [
    '   .---.        ',
    '  / o  o\\       ',
    ' |   >   |      ',
    ' |  \\__/ |      ',
    ' /         \\    ',
    ' \\  /|   |\\ \\   ',
    '    /|___|\\     ',
    '      / \\       ',
    '     _/ \\_      ',
  ].join('\n'),
];

const RAINBOW_CLASSES: readonly string[] = [
  'text-rose-400',
  'text-amber-400',
  'text-emerald-400',
  'text-cyan-400',
  'text-sky-400',
  'text-violet-400',
];

const PARROTS = [
  { id: 'lead', delay: '0s', frameOffset: 0, colorOffset: 0 },
  { id: 'mid', delay: '-3.6s', frameOffset: 2, colorOffset: 2 },
  { id: 'tail', delay: '-7.2s', frameOffset: 4, colorOffset: 4 },
] as const;

/**
 * Animated ASCII Party Parrot parade banner on a dark terminal-style canvas.
 */
export function PartyParrotBanner() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % PARROT_FRAMES.length);
    }, 110);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative h-40 w-full overflow-hidden bg-slate-950 select-none sm:h-48"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(56 189 248 / 0.35) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="pointer-events-none absolute top-2.5 left-4 font-mono text-[10px] tracking-wider text-slate-500 sm:left-6 sm:text-xs">
        <span className="text-emerald-400">~/zapdoskit1</span>{' '}
        <span className="text-slate-600">$</span> party-parrot --parade
      </div>

      {PARROTS.map((parrot) => {
        const frame =
          PARROT_FRAMES[(tick + parrot.frameOffset) % PARROT_FRAMES.length];
        const colorClass =
          RAINBOW_CLASSES[(tick + parrot.colorOffset) % RAINBOW_CLASSES.length];

        return (
          <pre
            key={parrot.id}
            style={{ animationDelay: parrot.delay }}
            className={`animate-parrot-parade absolute top-8 font-mono text-[9px] leading-[10px] font-bold sm:top-9 sm:text-[11px] sm:leading-[12px] ${colorClass}`}
          >
            {frame}
          </pre>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900/90 to-transparent" />
    </div>
  );
}
