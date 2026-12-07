import { useEffect, useRef } from 'react';

/**
 * Floating powder-dust canvas. Fills its positioned parent.
 * Pauses itself when off-screen and draws a still frame if the user prefers reduced motion.
 */
export default function PowderParticles({
  colors = ['#a9bd5a', '#d4d99a', '#f1e9c6'],
  count = 70,
  speed = 1,
  className = '',
}) {
  const canvasRef = useRef(null);
  const colorKey = colors.join(',');

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const palette = colorKey.split(',');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    const rand = (a, b) => a + Math.random() * (b - a);

    const parts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(0.6, 2.8),
      vx: rand(-0.15, 0.15),
      vy: -rand(0.08, 0.45),
      a: rand(0.25, 0.85),
      t: rand(0, Math.PI * 2),
      c: palette[Math.floor(Math.random() * palette.length)],
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts.forEach((p) => {
        if (p.x <= 1) {
          p.x *= w;
          p.y *= h;
        }
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.t));
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const p of parts) {
        p.t += 0.012 * speed;
        p.x += (p.vx + Math.sin(p.t) * 0.22) * speed;
        p.y += p.vy * speed;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    if (reduce) {
      draw();
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(step);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [colorKey, count, speed]);

  return <canvas ref={canvasRef} className={`particles ${className}`} aria-hidden="true" />;
}
