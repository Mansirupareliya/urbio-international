import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { Arrow, Star } from './Icons';
import { products } from '../data/products';
import { summarize } from '../hooks/useReviews';

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/** Row of 5 stars; `value` may be fractional (e.g. 4.6). */
export function Stars({ value, size = 16, className = '' }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className={`stars5 ${className}`} role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      <span className="stars5__base">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={size} />
        ))}
      </span>
      <span className="stars5__fill" style={{ width: `${pct}%` }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={size} />
        ))}
      </span>
    </span>
  );
}

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/* ---------------- Rating form (in "Our promise") ---------------- */
export function RatingForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ product: products[0]?.name ?? '', name: '', place: '', title: '', text: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const shown = hover || rating;

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;
    if (!rating) return setError('Please choose a star rating.');
    if (!form.name.trim()) return setError('Please add your name.');
    if (form.text.trim().length < 10) return setError('Please write a few words about the product (10+ characters).');
    setError('');
    setSaving(true);
    try {
      await onSubmit({
        rating,
        product: form.product,
        name: form.name.trim().slice(0, 40),
        place: form.place.trim().slice(0, 40),
        title: form.title.trim().slice(0, 70),
        text: form.text.trim().slice(0, 600),
      });
      setDone(true);
    } catch (err) {
      setError(err.message || 'Could not save your review. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    setDone(false);
    setRating(0);
    setForm((f) => ({ ...f, name: '', place: '', title: '', text: '' }));
  };

  if (done) {
    return (
      <div className="rate rate--done">
        <span className="rate__check" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l7 7 15-16" />
          </svg>
        </span>
        <h3>Thank you!</h3>
        <p>Your review is now live in our customer reviews.</p>
        <a href="#review-list" className="rate__link">
          See your review <Arrow size={16} />
        </a>
        <button type="button" className="rate__again" onClick={reset}>
          Write another review
        </button>
      </div>
    );
  }

  return (
    <form className="rate" onSubmit={submit} noValidate>
      <p className="eyebrow">Rate our products</p>
      <h3 className="rate__title">Share your experience</h3>

      <div className="rate__stars" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} star${n > 1 ? 's' : ''} – ${LABELS[n]}`}
            className={n <= shown ? 'is-on' : ''}
            style={{ '--n': n }}
            onMouseEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => {
              setRating(n);
              setError('');
            }}
          >
            <Star size={30} />
          </button>
        ))}
        <span className="rate__label" key={shown}>
          {shown ? LABELS[shown] : 'Tap to rate'}
        </span>
      </div>

      <label className="rate__field">
        <span>Product</span>
        <select value={form.product} onChange={set('product')}>
          {products.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
      </label>

      <div className="rate__row">
        <label className="rate__field">
          <span>Your name *</span>
          <input value={form.name} onChange={set('name')} maxLength={40} autoComplete="name" />
        </label>
        <label className="rate__field">
          <span>City</span>
          <input value={form.place} onChange={set('place')} maxLength={40} autoComplete="address-level2" />
        </label>
      </div>

      <label className="rate__field">
        <span>Headline</span>
        <input value={form.title} onChange={set('title')} maxLength={70} placeholder="Sum it up in a few words" />
      </label>

      <label className="rate__field">
        <span>Your review *</span>
        <textarea value={form.text} onChange={set('text')} maxLength={600} rows={3} placeholder="What did you like about it?" />
      </label>

      {error && (
        <p className="rate__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--dark rate__submit" disabled={saving} aria-busy={saving}>
        {saving ? 'Saving…' : 'Submit review'} {!saving && <Arrow size={16} />}
      </button>
    </form>
  );
}

/* ---------------- Customer reviews section ---------------- */
export function CustomerReviews({ reviews, lastId, onReview }) {
  const [filter, setFilter] = useState(0); // 0 = all stars
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const { total, average, counts } = summarize(reviews);
  const list = filter ? reviews.filter((r) => r.rating === filter) : reviews;

  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  const scrollByCard = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.rcard');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 20), behavior: 'smooth' });
  };

  // Back to the first card when the filter changes or a new review is added.
  useEffect(() => {
    track.current?.scrollTo({ left: 0, behavior: 'smooth' });
    const id = setTimeout(updateEdges, 400);
    return () => clearTimeout(id);
  }, [filter, lastId, reviews.length]);
  const recommend = total ? Math.round((reviews.filter((r) => r.rating >= 4).length / total) * 100) : 0;

  return (
    <section className="section creviews" id="reviews">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow">Customer reviews</p>
            <h2 className="h2">
              What our <em>customers</em> say
            </h2>
          </Reveal>
        </div>

        <Reveal variant="up" className="ratebox" id="rate">
          <div className="ratebox__intro">
            <p className="eyebrow">Your voice</p>
            <h3 className="h2">
              Write a <em>review</em>
            </h3>
            <p>
              Tried our turmeric, moringa, sesame, psyllium or roasted clay? Tell other customers what you thought. Your
              review appears straight away below.
            </p>
            <span className="ratebox__ornament" aria-hidden="true">
              <i />
              <b />
              <i />
            </span>
          </div>
          <div className="ratebox__form">
            <RatingForm onSubmit={onReview} />
          </div>
        </Reveal>

        <div className="creviews__grid" id="review-list">
          <Reveal variant="left" className="creviews__summary">
            <div className="creviews__score">
              <strong>{average.toFixed(1)}</strong>
              <div>
                <Stars value={average} size={20} />
                <small>
                  Based on {total} review{total === 1 ? '' : 's'}
                </small>
              </div>
            </div>

            <ul className="creviews__bars">
              {[5, 4, 3, 2, 1].map((n) => {
                const pct = total ? (counts[n] / total) * 100 : 0;
                return (
                  <li key={n}>
                    <button
                      className={filter === n ? 'is-active' : ''}
                      onClick={() => setFilter((f) => (f === n ? 0 : n))}
                      aria-pressed={filter === n}
                      aria-label={`Show ${n}-star reviews (${counts[n]})`}
                    >
                      <span className="creviews__bar-label">
                        {n} <Star size={12} />
                      </span>
                      <span className="creviews__bar">
                        <i style={{ width: `${pct}%` }} />
                      </span>
                      <span className="creviews__bar-count">{counts[n]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="creviews__recommend">
              <strong>{recommend}%</strong> of customers rate us 4 stars or more
            </p>

            <a href="#rate" className="btn btn--dark creviews__cta">
              Write a review <Arrow size={16} />
            </a>
          </Reveal>

        </div>

        <div className="creviews__rowhead">
          <p>
            {filter > 0 ? (
              <>
                Showing {list.length} {filter}-star review{list.length === 1 ? '' : 's'}
                <button onClick={() => setFilter(0)}>Clear filter</button>
              </>
            ) : (
              <>All {list.length} reviews</>
            )}
          </p>
          <div className="creviews__arrows">
            <button className="round-btn" aria-label="Previous reviews" disabled={edge.start} onClick={() => scrollByCard(-1)}>
              <Arrow size={18} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button className="round-btn" aria-label="Next reviews" disabled={edge.end} onClick={() => scrollByCard(1)}>
              <Arrow size={18} />
            </button>
          </div>
        </div>

        <div className="creviews__track" ref={track} onScroll={updateEdges} tabIndex={0} aria-label="Customer reviews">
          {list.length === 0 && <p className="creviews__empty">No {filter}-star reviews yet.</p>}
          {list.map((r, i) => (
            <article key={r.id} className={`rcard ${r.id === lastId ? 'is-new' : ''}`} style={{ '--i': i }}>
              <header className="rcard__head">
                <span className="rcard__avatar" aria-hidden="true">
                  {r.name.trim().charAt(0).toUpperCase()}
                </span>
                <div>
                  <strong>{r.name}</strong>
                  <small>
                    {r.place ? `${r.place} · ` : ''}
                    {formatDate(r.date)}
                  </small>
                </div>
                {r.id === lastId && <span className="rcard__new">Your review</span>}
              </header>
              <Stars value={r.rating} size={14} />
              {r.title && <h3 className="rcard__title">{r.title}</h3>}
              <p className="rcard__text">“{r.text}”</p>
              <p className="rcard__product">on {r.product}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
