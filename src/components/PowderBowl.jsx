import { useId } from 'react';

/** Wooden bowl with a powder mound; the colour animates when `color` changes. */
export default function PowderBowl({ color, dark }) {
  const uid = useId().replace(/:/g, '');
  const wood = `wood-${uid}`;
  const grain = `pgrain-${uid}`;
  const mound = `mound-${uid}`;

  return (
    <svg className="bowl" viewBox="0 0 400 320" aria-hidden="true">
      <defs>
        <linearGradient id={wood} x1="0" x2="1">
          <stop offset="0" stopColor="#5a3a22" />
          <stop offset=".45" stopColor="#8a5b36" />
          <stop offset="1" stopColor="#4a2e1a" />
        </linearGradient>
        <radialGradient id={mound} cx=".45" cy=".25" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </radialGradient>
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="3" seed="9" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".45" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in2="SourceGraphic" mode="multiply" />
        </filter>
      </defs>

      <ellipse cx="200" cy="292" rx="160" ry="16" fill="#000" opacity=".14" />

      {/* spilled powder */}
      <g className="bowl__spill">
        <ellipse cx="80" cy="284" rx="42" ry="8" style={{ fill: color }} filter={`url(#${grain})`} />
        <ellipse cx="320" cy="288" rx="30" ry="6" style={{ fill: color }} filter={`url(#${grain})`} />
      </g>

      {/* mound */}
      <path
        className="bowl__mound"
        d="M70 168 C 110 150, 140 70, 200 64 C 262 70, 290 150, 330 168 Z"
        style={{ fill: color }}
        filter={`url(#${grain})`}
      />
      <path d="M70 168 C 110 150, 140 70, 200 64 C 262 70, 290 150, 330 168 Z" fill={`url(#${mound})`} />
      <path
        d="M120 140 C 150 120, 170 96, 200 90"
        fill="none"
        style={{ stroke: dark }}
        strokeOpacity=".35"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* bowl */}
      <path d="M48 160 H352 C 352 236, 290 276, 200 276 C 110 276, 48 236, 48 160 Z" fill={`url(#${wood})`} />
      <ellipse cx="200" cy="162" rx="152" ry="14" fill="#6b4529" />
      <ellipse cx="200" cy="160" rx="146" ry="10" style={{ fill: color }} opacity=".95" filter={`url(#${grain})`} />
      <path d="M78 200 C 110 236, 160 252, 220 252" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="6" strokeLinecap="round" />
      <path d="M150 276 h100 l-10 12 h-80 z" fill="#3e2716" />
    </svg>
  );
}
