import { useId } from 'react';

/** Illustrated glass jar filled with the product's powder colour. */
export default function ProductJar({ product, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const clip = `jar-clip-${uid}`;
  const grain = `grain-${uid}`;
  const shade = `shade-${uid}`;

  return (
    <svg className={`jar ${className}`} viewBox="0 0 200 240" role="img" aria-label={product.name}>
      <defs>
        <clipPath id={clip}>
          <rect x="38" y="62" width="124" height="152" rx="20" />
        </clipPath>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="g" />
          <feComponentTransfer in="g" result="ga">
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
          <feComposite in="ga" in2="SourceGraphic" operator="in" result="tex" />
          <feBlend in="SourceGraphic" in2="tex" mode="multiply" />
        </filter>
        <linearGradient id={shade} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".18" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="222" rx="70" ry="7" fill="#000" opacity=".12" />

      {/* glass */}
      <rect x="38" y="62" width="124" height="152" rx="20" fill="#fff" opacity=".35" />
      <g clipPath={`url(#${clip})`}>
        <path
          d="M30 98 Q 60 88 100 96 T 170 92 V 230 H 30 Z"
          fill={product.color}
          filter={`url(#${grain})`}
          className="jar__powder"
        />
        <path d="M30 98 Q 60 88 100 96 T 170 92" fill="none" stroke={product.dark} strokeOpacity=".35" strokeWidth="2" />
        <rect x="38" y="62" width="124" height="152" fill={`url(#${shade})`} />
      </g>
      <rect x="38" y="62" width="124" height="152" rx="20" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <rect x="50" y="76" width="8" height="120" rx="4" fill="#fff" opacity=".45" />

      {/* lid */}
      <rect x="44" y="38" width="112" height="30" rx="7" fill="#2a2c22" />
      <rect x="44" y="38" width="112" height="9" rx="5" fill="#3c3f31" />
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={i} x1={52 + i * 8} y1="50" x2={52 + i * 8} y2="64" stroke="#1a1b14" strokeWidth="1.2" opacity=".6" />
      ))}

      {/* label */}
      <rect x="50" y="118" width="100" height="72" rx="3" fill="#f8f3ea" />
      <rect x="54" y="122" width="92" height="64" rx="2" fill="none" stroke={product.dark} strokeOpacity=".5" strokeWidth=".8" />
      <text x="100" y="137" textAnchor="middle" className="jar__brand" fill="#2b3320">
        URBIO
      </text>
      <line x1="80" y1="142" x2="120" y2="142" stroke={product.dark} strokeOpacity=".6" strokeWidth=".6" />
      <text x="100" y="158" textAnchor="middle" className="jar__name" fill={product.dark}>
        {product.name.replace(' Powder', '').toUpperCase()}
      </text>
      <text x="100" y="170" textAnchor="middle" className="jar__sub" fill="#6f6a5c">
        {product.sanskrit} · {product.weight}
      </text>
      <circle cx="100" cy="179" r="2.2" fill={product.color} />
    </svg>
  );
}
