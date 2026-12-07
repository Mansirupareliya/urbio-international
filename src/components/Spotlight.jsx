import { useState } from 'react';
import Reveal from './Reveal';
import PowderParticles from './PowderParticles';
import { Leaf } from './Icons';
import { products } from '../data/products';

const featured = products;

export function Spotlight() {
  const [active, setActive] = useState(0);
  const p = featured[active];

  return (
    <section className="section spotlight" id="spotlight" style={{ '--accent': p.color, '--accent-dark': p.dark }}>
      <div className="spotlight__wash" data-parallax="0.18" />
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow">Product spotlight</p>
            <h2 className="h2">
              Meet our <em>products</em>
            </h2>
          </Reveal>
        </div>

        <div className="spotlight__grid">
          <Reveal variant="left" as="ul" className="spotlight__list">
            {featured.map((f, i) => (
              <li key={f.id}>
                <button className={i === active ? 'is-active' : ''} onClick={() => setActive(i)}>
                  <span className="spotlight__swatch" style={{ background: f.color }}>
                    {(f.spotlight ?? f.images?.[0]) && <img src={f.spotlight ?? f.images[0]} alt="" />}
                  </span>
                  <span>
                    <strong>{f.name.replace(' Powder', '')}</strong>
                    <small>{f.sanskrit}</small>
                  </span>
                </button>
              </li>
            ))}
          </Reveal>

          <Reveal variant="zoom" delay={100} className="spotlight__stage">
            <svg className="spotlight__ring spin-slow" viewBox="0 0 300 300" aria-hidden="true">
              <defs>
                <path id="ring-path" d="M150 150 m-130 0 a130 130 0 1 1 260 0 a130 130 0 1 1 -260 0" />
              </defs>
              <text className="spotlight__ring-text">
                <textPath href="#ring-path" textLength="812" lengthAdjust="spacing">
                  {`${p.sanskrit.toUpperCase()} · ${p.dosha.toUpperCase()} · SINGLE ORIGIN · STONE GROUND · `}
                </textPath>
              </text>
            </svg>
            <div className="spotlight__photo" key={p.id}>
              <img src={p.spotlight ?? p.images?.[0]} alt={p.name} />
            </div>
            <PowderParticles colors={[p.color, p.dark, '#f1e9c6']} count={40} speed={0.8} />
          </Reveal>

          <Reveal variant="right" delay={200} className="spotlight__info">
            <div key={p.id} className="spotlight__detail">
              <p className="spotlight__dosha">
                <Leaf size={16} /> {p.dosha}
              </p>
              <h3>{p.name}</h3>
              <p className="spotlight__desc">{p.desc}.</p>
              <ul className="spotlight__benefits">
                {p.benefits.map((b, i) => (
                  <li key={b} style={{ '--i': i }}>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="spotlight__use">
                <small>How to use</small>
                <p>{p.use}</p>
              </div>
              <div className="spotlight__buy">
                <span>
                  <small>Pack size</small> {p.weight}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

