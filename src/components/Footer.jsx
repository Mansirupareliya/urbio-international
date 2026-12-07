import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { CONTACT } from './Contact';
import { products } from '../data/products';
import {
  Arrow,
  ArrowUp,
  Facebook,
  Flask,
  Instagram,
  Leaf,
  Mortar,
  Pinterest,
  Return,
  Shield,
  Sparkle,
  Truck,
  Youtube,
} from './Icons';

export function Badges() {
  const items = [
    [Leaf, '100% Natural'],
    [Flask, 'Lab Tested'],
    [Mortar, 'Stone Ground'],
    [Shield, 'No Additives'],
    [Sparkle, 'Small Batch'],
    [Leaf, 'Vegan & Cruelty Free'],
    [Truck, 'Ships Worldwide'],
  ];
  const row = items.map(([Icon, label], i) => (
    <span className="badges__item" key={i}>
      <Icon size={22} /> {label}
    </span>
  ));
  return (
    <section className="badges" aria-label="Quality standards">
      <div className="badges__track">
        {row}
        {row}
      </div>
    </section>
  );
}

export function Gallery() {
  // One photo of each product (tiles 0 & 3 are tall, 2 & 7 are wide).
  const imgs = [
    '/images/products/dhana-2.jpg',
    '/images/products/turmeric-1.jpg',
    '/images/products/garam-1.jpg',
    '/images/products/moringa-2.jpg',
    '/images/products/sesame-2.jpg',
    '/images/products/clay-1.jpg',
    '/images/products/dhana-4.jpg',
    '/images/products/psyllium-2.jpg',
  ];
  return (
    <section className="section gallery">
      <div className="container">
        <div className="section-head">
          <Reveal variant="left">
            <p className="eyebrow">#UrbioRituals</p>
            <h2 className="h2">
              From our <em>kitchen</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="link-arrow">
              <Instagram size={18} /> Follow @urbiointernational
            </a>
          </Reveal>
        </div>
        <div className="gallery__grid">
          {imgs.map((src, i) => (
            <Reveal key={src} variant="zoom" delay={i * 90} className={`gallery__item gallery__item--${i}`}>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Open Urbio International on Instagram">
                <img src={src} alt="" loading="lazy" />
                <span className="gallery__hover">
                  <Instagram size={26} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="newsletter" id="contact">
      <div className="container newsletter__inner">
        <Reveal variant="left" className="newsletter__img">
          <img src="/images/7.jpg" alt="Herbal powder in a jar with a scoop" />
        </Reveal>
        <Reveal variant="right" delay={120} className="newsletter__copy">
          <p className="eyebrow">Let's stay rooted</p>
          <h2 className="h2">
            Join the <em>circle</em>
          </h2>
          <p>Seasonal rituals, Ayurvedic recipes and early access to new harvests — plus 15% off your first order.</p>
          {done ? (
            <p className="newsletter__thanks">
              <Sparkle size={18} /> Thank you — your welcome code is on its way.
            </p>
          ) : (
            <form
              className="newsletter__form"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setDone(true);
              }}
            >
              <input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
              <button className="btn btn--dark" type="submit">
                Subscribe <Arrow size={16} />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

const quick = [
  ['Products', '#shop'],
  ['Our Story', '#film'],
  ['Our Process', '#process'],
  ['Meet our Products', '#spotlight'],
  ['Customer Reviews', '#reviews'],
  ['Contact Us', '#contact'],
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__wrap footer__grid">
        <div className="footer__brand">
          <a href="#top" className="logo logo--footer logo--img" aria-label="Urbio International home">
            <img src="/logo-light.png" alt="Urbio International" width="926" height="351" />
          </a>
          <p>Pure spices, herbal powders, seeds and roasted clay, carefully cleaned and packed in India for customers around the world.</p>
          <div className="footer__social">
            {[
              [Instagram, 'Instagram', CONTACT.instagram],
              [Facebook, 'Facebook', '#'],
              [Pinterest, 'Pinterest', '#'],
              [Youtube, 'YouTube', '#'],
            ].map(([Icon, label, href]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <p className="footer__title">Quick links</p>
          {quick.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </div>

        <div className="footer__col">
          <p className="footer__title">Our products</p>
          {products.map((p) => (
            <a key={p.id} href="#shop">
              {p.name}
            </a>
          ))}
        </div>

        <div className="footer__col footer__contact">
          <p className="footer__title">Get in touch</p>
          <address>
            {CONTACT.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
          <small>{CONTACT.hours}</small>
        </div>
      </div>

      <div className="footer__wrap footer__bottom">
        <span>© {year} Urbio International. All rights reserved.</span>
        <span className="footer__made">
          Made with care in India <i aria-hidden="true">✦</i>
        </span>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const c = 2 * Math.PI * 22;
  return (
    <button
      className={`totop ${progress > 0.08 ? 'is-shown' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg viewBox="0 0 50 50" aria-hidden="true">
        <circle cx="25" cy="25" r="22" className="totop__track" />
        <circle cx="25" cy="25" r="22" className="totop__bar" strokeDasharray={c} strokeDashoffset={c * (1 - progress)} />
      </svg>
      <ArrowUp size={18} />
    </button>
  );
}
