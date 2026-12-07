import { useCallback, useEffect, useState } from 'react';

/*
 * PLACEHOLDER reviews, shown only while no real review has been saved yet.
 * Delete them (make this an empty array) if you prefer an empty section.
 */
const seed = [
  {
    id: 'seed-1',
    rating: 5,
    title: 'Vivid colour, strong aroma',
    text: 'The turmeric colour is so vivid and the aroma is strong. A pinch is all my golden milk needs.',
    name: 'Priya S.',
    place: 'Mumbai',
    product: 'Turmeric Powder',
    date: '2026-11-18',
  },
  {
    id: 'seed-2',
    rating: 5,
    title: 'Clean and fine',
    text: 'Isabgol every night with warm water. Clean, fine husk with no grit at all.',
    name: 'Daniel R.',
    place: 'London',
    product: 'Psyllium Husk',
    date: '2026-11-02',
  },
  {
    id: 'seed-3',
    rating: 4,
    title: 'Perfect for til ladoos',
    text: 'Beautiful packaging, honest ingredients. The sesame seeds are perfectly clean — my til ladoos came out great.',
    name: 'Aisha K.',
    place: 'Dubai',
    product: 'Sesame Seeds',
    date: '2026-10-21',
  },
  {
    id: 'seed-4',
    rating: 5,
    title: 'Just like home',
    text: 'The roasted clay has that authentic earthy aroma, exactly like I remember from home.',
    name: 'Meera J.',
    place: 'Bengaluru',
    product: 'Roasted Clay',
    date: '2026-10-09',
  },
];

/*
 * Paste your Google Sheet web-app URL here (see google-sheet-reviews/README.md).
 * While it is empty, reviews are kept only in each visitor's own browser.
 */
export const REVIEWS_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxDkhuoeGCEW2YAZGGV6KR9KdDyNL3YXzXZWhu78GYOZfoQmzaJmL1rp4C6jT7KRvU/exec';

const KEY = 'urbio-reviews-v1';
const POLL_MS = 60000;

function loadLocal() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/**
 * Customer reviews.
 * - With REVIEWS_SHEET_URL set: stored in your Google Sheet and shown to every visitor
 *   (refreshed every minute). Placeholder reviews show only until the first real one.
 * - Without it: stored in this browser's localStorage only.
 */
export function useReviews() {
  const shared = Boolean(REVIEWS_SHEET_URL);
  const [list, setList] = useState(() => (shared ? [] : loadLocal()));
  const [lastId, setLastId] = useState(null);

  // local mode: persist to this browser
  useEffect(() => {
    if (shared) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      /* storage full or blocked: keep in memory */
    }
  }, [list, shared]);

  // shared mode: load from the sheet, then keep it fresh
  const refresh = useCallback(async () => {
    if (!shared) return;
    try {
      const res = await fetch(REVIEWS_SHEET_URL, { cache: 'no-store' });
      const data = await res.json();
      if (Array.isArray(data.reviews)) setList(data.reviews);
    } catch {
      /* offline or sheet unavailable: keep what we have */
    }
  }, [shared]);

  useEffect(() => {
    if (!shared) return;
    refresh();
    const id = setInterval(() => document.visibilityState === 'visible' && refresh(), POLL_MS);
    window.addEventListener('focus', refresh);
    return () => {
      clearInterval(id);
      window.removeEventListener('focus', refresh);
    };
  }, [shared, refresh]);

  /** Resolves with the saved review; rejects with a readable message. */
  const addReview = useCallback(
    async (r) => {
      if (!shared) {
        const review = { ...r, id: `r-${Date.now()}`, date: new Date().toISOString().slice(0, 10) };
        setList((l) => [review, ...l]);
        setLastId(review.id);
        return review;
      }
      let data;
      try {
        // text/plain avoids a CORS pre-flight, which Google Apps Script does not answer
        const res = await fetch(REVIEWS_SHEET_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(r),
        });
        data = await res.json();
      } catch {
        throw new Error('Could not save your review. Please check your connection and try again.');
      }
      if (!data?.review) throw new Error(data?.error || 'Could not save your review. Please try again.');
      setList((l) => [data.review, ...l.filter((x) => x.id !== data.review.id)]);
      setLastId(data.review.id);
      return data.review;
    },
    [shared]
  );

  const reviews = shared ? (list.length ? list : seed) : [...list, ...seed];
  return { reviews, addReview, lastId };
}

export function summarize(reviews) {
  const counts = [0, 0, 0, 0, 0, 0];
  reviews.forEach((r) => (counts[r.rating] += 1));
  const total = reviews.length;
  const average = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  return { total, average, counts };
}
