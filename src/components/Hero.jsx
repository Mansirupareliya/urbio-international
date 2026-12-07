import { Arrow, Flask, Leaf, Mortar, Play } from './Icons';
import { useEffect, useRef, useState } from 'react';
import PowderParticles from './PowderParticles';

/*
 * Hero reel. Each slide is an image (shown with slow camera motion) or a video.
 * To use real clips, drop .mp4 files in /public/hero and add `video: '/hero/clip.mp4'`
 * (keep `src` as the poster image).
 */
const reel = [
  { src: '/hero/hero-4.jpg', alt: 'Colourful Indian spices in clay bowls on dark slate', motion: 'full', fit: 'full' },
  { src: '/hero/hero-5.jpg', alt: 'Red chilli powder in a clay bowl with dried red chillies', motion: 'up' },
  { src: '/hero/hero-2.jpg', alt: 'Spices and herbal powders in white spoons', motion: 'in' },
  { src: '/hero/hero-3.jpg', alt: 'Bowls of red chilli, turmeric and herbal powders', motion: 'out' },
];
const SLIDE_MS = 6000;

function HeroReel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const videos = useRef([]);

  useEffect(() => {
    if (paused) return;
    const slide = reel[active];
    // Video slides advance when the clip ends; image slides on a timer.
    if (slide.video) return;
    const id = setTimeout(() => setActive((n) => (n + 1) % reel.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [active, paused]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !paused) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [active, paused]);

  return (
    <div className="reel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {reel.map((s, i) => (
        <div key={s.src} className={`reel__slide reel__slide--${s.motion} ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
          {s.video ? (
            <video
              ref={(el) => (videos.current[i] = el)}
              src={s.video}
              poster={s.src}
              muted
              playsInline
              preload="metadata"
              onEnded={() => setActive((n) => (n + 1) % reel.length)}
            />
          ) : s.fit === 'full' ? (
            <>
              <img src={s.src} alt="" className="reel__backdrop" />
              <img src={s.src} alt={s.alt} className="reel__full" />
            </>
          ) : (
            <img src={s.src} alt={s.alt} />
          )}
        </div>
      ))}
      <div className="reel__bars">
        {reel.map((s, i) => (
          <button
            key={s.src}
            aria-label={`Show slide ${i + 1}`}
            className={`${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''} ${paused ? 'is-paused' : ''}`}
            style={{ '--dur': `${SLIDE_MS}ms` }}
            onClick={() => setActive(i)}
          >
            <span key={i === active ? `a${active}` : 'x'} />
          </button>
        ))}
      </div>
    </div>
  );
}

const FloatingLeaf = ({ className }) => (
  <svg className={`float-leaf ${className}`} viewBox="0 0 60 60" aria-hidden="true">
    <path d="M8 52C8 26 24 10 54 6c-2 30-18 46-46 46Z" fill="#7c9a3a" />
    <path d="M8 52 40 20" stroke="#4f6620" strokeWidth="1.5" fill="none" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" data-parallax="0.25" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero-in" style={{ '--d': '.15s' }}>
            Rooted in Ayurveda
          </p>
          <h1 className="hero__title">
            <span className="mask">
              <span className="hero-rise" style={{ '--d': '.3s' }}>
                Pure Herbs.
              </span>
            </span>
            <span className="mask">
              <span className="hero-rise" style={{ '--d': '.45s' }}>
                <em>Ancient</em> Rituals.
              </span>
            </span>
          </h1>
          <p className="hero__lead hero-in" style={{ '--d': '.7s' }}>
            Pure turmeric, moringa, dhana, garam masala, sesame seeds, psyllium husk and roasted clay. Shade-dried, slowly milled and sealed
            fresh, from Indian farms to your daily ritual.
          </p>
          <div className="hero__ctas hero-in" style={{ '--d': '.85s' }}>
            <a className="btn btn--dark" href="#shop">
              Shop now <Arrow size={18} />
            </a>
            <a className="btn btn--play" href="#film">
              <span className="btn--play__ring">
                <Play size={14} />
              </span>
              Watch our story
            </a>
          </div>
          <ul className="hero__trust hero-in" style={{ '--d': '1s' }}>
            <li>
              <Leaf /> 100% natural
            </li>
            <li>
              <Flask /> Lab tested
            </li>
            <li>
              <Mortar /> Stone ground
            </li>
          </ul>
        </div>

        <div className="hero__visual" data-parallax="0.06">
          <div className="hero__arch hero-arch">
            <HeroReel />
            <div className="hero__arch-shade" />
            <PowderParticles colors={['#f0b43c', '#f6e3b0', '#d9772b']} count={60} />
          </div>
          <div className="hero__arch-line" />

          <svg className="seal spin-slow hero-in" style={{ '--d': '1.1s' }} viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="seal-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <circle cx="60" cy="60" r="58" fill="#f7f2e9" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="#b48a3c" strokeWidth=".6" />
            <text className="seal__text">
              <textPath href="#seal-circle" textLength="274" lengthAdjust="spacing">PURE · STONE GROUND · SMALL BATCH · AYURVEDA ·</textPath>
            </text>
            <g transform="translate(46 46) scale(1.15)" stroke="#5d6b2f" fill="none" strokeWidth="1.4">
              <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19 13 11" />
            </g>
          </svg>

          <FloatingLeaf className="float-leaf--a" />
          <FloatingLeaf className="float-leaf--b" />
          <FloatingLeaf className="float-leaf--c" />
        </div>
      </div>

      <a href="#shop" className="hero__scroll" aria-label="Scroll down">
        <span />
        Scroll
      </a>
    </section>
  );
}
