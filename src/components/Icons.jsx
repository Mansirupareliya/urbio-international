// Thin line icons in one consistent style (stroke = currentColor).
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const make = (paths) =>
  function Icon({ size = 24, ...props }) {
    return (
      <svg {...base} width={size} height={size} {...props}>
        {paths}
      </svg>
    );
  };

export const Leaf = make(
  <>
    <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
    <path d="M5 19 13 11" />
  </>
);
export const Flask = make(
  <>
    <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
    <path d="M7.5 15h9" />
  </>
);
export const Drop = make(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />);
export const Search = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>
);
export const User = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </>
);
export const Bag = make(
  <>
    <path d="M5 8h14l-1 13H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </>
);
export const Truck = make(
  <>
    <path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" />
    <circle cx="6" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </>
);
export const Gift = make(
  <>
    <path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14" />
    <path d="M12 7c-2-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3-2-5 1" />
  </>
);
export const Arrow = make(<path d="M4 12h15m-5-5 5 5-5 5" />);
export const ArrowUp = make(<path d="M12 19V5m-6 6 6-6 6 6" />);
export const Plus = make(<path d="M12 5v14M5 12h14" />);
export const Minus = make(<path d="M5 12h14" />);
export const Close = make(<path d="M6 6l12 12M18 6 6 18" />);
export const Menu = make(<path d="M4 7h16M4 12h16M4 17h10" />);
export const Play = make(<path d="M8 5v14l11-7L8 5Z" fill="currentColor" stroke="none" />);
export const Pause = make(
  <>
    <rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
    <rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
  </>
);
export const Expand = make(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />);
export const Heart = make(
  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
);
export const Star = make(
  <path
    d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"
    fill="currentColor"
    stroke="none"
  />
);
export const Mortar = make(
  <>
    <path d="M3 11h18c0 4.5-3.5 8-9 8s-9-3.5-9-8Z" />
    <path d="M9 19l-1 2h8l-1-2" />
    <path d="M14 11 19 4" strokeWidth="2" />
  </>
);
export const Flower = make(
  <>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 9.5C10 6 10.5 3.5 12 3c1.5.5 2 3 0 6.5ZM14.5 12c3.5-2 6-1.5 6.5 0-.5 1.5-3 2-6.5 0ZM12 14.5c2 3.5 1.5 6 0 6.5-1.5-.5-2-3 0-6.5ZM9.5 12c-3.5 2-6 1.5-6.5 0 .5-1.5 3-2 6.5 0Z" />
  </>
);
export const Root = make(
  <>
    <path d="M12 3v7M8 4c0 3 4 3 4 6M16 4c0 3-4 3-4 6" />
    <path d="M12 10c-3 0-5 3-5 6M12 10c3 0 5 3 5 6M12 10v11M7 16l-2 3M17 16l2 3" />
  </>
);
export const Fruit = make(
  <>
    <circle cx="12" cy="14" r="7" />
    <path d="M12 7c0-2 1-3.5 3-4M12 7c-1.5-1.5-3.5-1.5-4.5-.5" />
  </>
);
export const Sparkle = make(
  <path d="M12 3c.6 4.8 2.2 6.4 7 7-4.8.6-6.4 2.2-7 7-.6-4.8-2.2-6.4-7-7 4.8-.6 6.4-2.2 7-7ZM19 16c.3 1.8.9 2.4 2.5 2.7-1.6.3-2.2.9-2.5 2.6-.3-1.7-.9-2.3-2.5-2.6 1.6-.3 2.2-.9 2.5-2.7Z" />
);
export const Sun = make(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>
);
export const Sieve = make(
  <>
    <ellipse cx="12" cy="9" rx="8" ry="3" />
    <path d="M4 9c0 4 3.5 7 8 7s8-3 8-7M12 16v2M9 19h.01M12 21h.01M15 19h.01" />
  </>
);
export const Jar = make(
  <>
    <rect x="7" y="3" width="10" height="4" rx="1" />
    <path d="M6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7Z" />
    <path d="M9 12h6v4H9z" />
  </>
);
export const Shield = make(
  <>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </>
);
export const Return = make(
  <>
    <path d="M4 9h11a5 5 0 0 1 0 10H8" />
    <path d="m8 5-4 4 4 4" />
  </>
);
export const Instagram = make(
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r=".6" fill="currentColor" />
  </>
);
export const Facebook = make(<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />);
export const Youtube = make(
  <>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10 9 5 3-5 3V9Z" fill="currentColor" />
  </>
);
export const Pinterest = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M11 8.5c3-1 5.5.5 5 3.5-.4 2.4-3 3.4-4.5 2M12 10l-2.5 10" />
  </>
);

export const Seed = make(
  <>
    <path d="M12 4c3.5 2.5 5 5.5 5 8.5A5 5 0 0 1 12 18a5 5 0 0 1-5-5.5C7 9.5 8.5 6.5 12 4Z" />
    <path d="M12 8v7M5 20c1.5-1 3-1.5 4.5-1.5M19 20c-1.5-1-3-1.5-4.5-1.5" />
  </>
);
export const Earth = make(
  <>
    <path d="M3 18 8 9l3 4 3-6 7 11H3Z" />
    <path d="M7 18l2-3M14 18l1.5-4" />
  </>
);
export const iconByName = { mortar: Mortar, flower: Flower, root: Root, leaf: Leaf, fruit: Fruit, seed: Seed, earth: Earth, sparkle: Sparkle };
