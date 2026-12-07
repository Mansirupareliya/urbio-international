import { useEffect, useState } from 'react';

export default function Preloader() {
  const [state, setState] = useState('show'); // show -> hide -> gone

  useEffect(() => {
    const t1 = setTimeout(() => setState('hide'), 1500);
    const t2 = setTimeout(() => setState('gone'), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === 'gone') return null;

  return (
    <div className={`preloader ${state === 'hide' ? 'is-hidden' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="preloader__mortar">
        <g className="preloader__pestle">
          <rect x="64" y="14" width="12" height="60" rx="6" fill="#5d3b22" transform="rotate(32 70 44)" />
        </g>
        <path d="M18 62h84c0 22-18 36-42 36S18 84 18 62Z" fill="#3a2a1c" />
        <ellipse cx="60" cy="62" rx="42" ry="6" fill="#7f9b3a" />
        <path d="M46 98h28l4 8H42z" fill="#2a1e14" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} className="preloader__dust" cx={50 + i * 5} cy="58" r="1.8" fill="#a9bd5a" style={{ '--i': i }} />
        ))}
      </svg>
      <p className="preloader__word">URBIO</p>
      <span className="preloader__bar" />
    </div>
  );
}
