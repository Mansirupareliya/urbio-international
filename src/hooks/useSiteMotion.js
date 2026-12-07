import { useEffect } from 'react';

/*
 * Site-wide motion layer:
 *  - scroll progress (sets --scroll on <html>, 0 → 1)
 *  - scroll-reveal for blocks that are not already wrapped in <Reveal>
 *  - soft parallax for elements with [data-parallax="0.15"]
 *  - pointer "spotlight" on cards (sets --mx / --my on the hovered card)
 * Everything is skipped when the visitor prefers reduced motion.
 */
const AUTO = [
  '.gallery__item',
  '.badges',
  '.creviews__rowhead',
].join(',');

const GLOW = '.pcard__frame, .rcard, .contact__card, .ratebox__form, .creviews__summary, .spotlight__detail, .promise';

export function useSiteMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      root.classList.add('motion-off');
      return;
    }
    root.classList.add('motion-on');

    /* scroll progress + parallax (one rAF per frame) */
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : '0');
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const speed = parseFloat(el.dataset.parallax) || 0.15;
          const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
          el.style.setProperty('--py', `${offset.toFixed(1)}px`);
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* auto reveal */
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('aa-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    const scan = () => {
      document.querySelectorAll(AUTO).forEach((el, i) => {
        // Re-observe anything still hidden: effects can run twice (React StrictMode),
        // and an element hidden by a previous run must still be revealed.
        if (el.classList.contains('aa-in') || el.closest('.reveal')) return;
        if (!el.classList.contains('aa')) {
          el.classList.add('aa');
          el.style.setProperty('--aa-i', String(i % 6));
        }
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    /* card spotlight that follows the pointer */
    const onMove = (e) => {
      const card = e.target.closest?.(GLOW);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
      mo.disconnect();
      root.classList.remove('motion-on');
      // never leave content hidden once this layer is gone
      document.querySelectorAll('.aa:not(.aa-in)').forEach((el) => el.classList.remove('aa'));
    };
  }, []);
}
