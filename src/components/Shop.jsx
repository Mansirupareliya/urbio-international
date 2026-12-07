import { useEffect, useMemo, useState } from 'react';
import { useInView } from '../hooks/useInView';
import Reveal from './Reveal';
import ProductJar from './ProductJar';
import { Arrow, Heart, iconByName } from './Icons';
import { categories, products } from '../data/products';

export function Categories({ active, onSelect }) {
  return (
    <section className="cats" id="categories">
      <div className="container">
        <Reveal className="cats__bar" variant="up">
          {categories.map((c, i) => {
            const Icon = iconByName[c.icon];
            return (
              <button
                key={c.id}
                className={`cat ${active === c.id ? 'is-active' : ''}`}
                style={{ '--i': i }}
                onClick={() => {
                  onSelect(c.id);
                  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="cat__icon">
                  <Icon size={30} />
                </span>
                <span className="cat__label">{c.label}</span>
              </button>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function ProductPhotos({ product, cycling }) {
  const imgs = product.images;
  const [idx, setIdx] = useState(0);

  // Gently cross-fade through the photos while the card is hovered.
  useEffect(() => {
    if (!cycling || imgs.length < 2) {
      setIdx(0);
      return;
    }
    const id = setInterval(() => setIdx((n) => (n + 1) % imgs.length), 1800);
    return () => clearInterval(id);
  }, [cycling, imgs.length]);

  return (
    <div className="pcard__photos">
      {imgs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? product.name : ''}
          loading="lazy"
          className={`pcard__photo ${i === idx ? 'is-active' : ''}`}
        />
      ))}
      {imgs.length > 1 && (
        <div className="pcard__dots" aria-hidden="true">
          {imgs.map((src, i) => (
            <span key={src} className={i === idx ? 'is-active' : ''} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, index }) {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const [hover, setHover] = useState(false);
  const [liked, setLiked] = useState(false);
  const label = categories.find((c) => c.id === product.category)?.label ?? product.category;

  return (
    <article
      ref={ref}
      className={`pcard ${inView ? 'is-in' : ''}`}
      style={{ '--i': index, '--tint': product.color, '--tint-dark': product.dark }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="pcard__frame">
        <div className="pcard__media">
          {product.images?.length ? (
            <ProductPhotos product={product} cycling={hover} />
          ) : (
            <ProductJar product={product} />
          )}
          <span className="pcard__shine" aria-hidden="true" />
          {product.badge && <span className="pcard__badge">{product.badge}</span>}
          <button
            className={`pcard__wish ${liked ? 'is-liked' : ''}`}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => setLiked((v) => !v)}
          >
            <Heart size={17} />
          </button>
        </div>

        <div className="pcard__body">
          <p className="pcard__sanskrit">{product.sanskrit}</p>
          <h3 className="pcard__name">{product.name}</h3>
          <span className="pcard__rule" aria-hidden="true">
            <i />
          </span>
          <p className="pcard__desc">{product.desc}</p>
          <ul className="pcard__benefits">
            {product.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="pcard__meta">
            <span>{label}</span>
            <span className="pcard__sep" />
            <span>{product.weight}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BestSellers({ filter, onFilter }) {
  const list = useMemo(() => {
    if (filter === 'All') return products;
    if (filter === 'New') return products.filter((p) => p.badge === 'New');
    return products.filter((p) => p.category === filter);
  }, [filter]);

  const tabs = ['All', 'Powders', 'Seeds', 'Earth'];

  return (
    <section className="section shop" id="shop">
      <div className="container">
        <div className="section-head">
          <Reveal variant="left">
            <p className="eyebrow">The apothecary</p>
            <h2 className="h2">
              Best <em>Sellers</em>
            </h2>
          </Reveal>
          <Reveal variant="right" className="tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={filter === t} className={`tab ${filter === t ? 'is-active' : ''}`} onClick={() => onFilter(t)}>
                {t === 'New' ? 'New In' : t}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="grid" key={filter}>
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <Reveal className="shop__more" variant="up">
          <a href="#spotlight" className="link-arrow">
            Explore every herb <Arrow size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
