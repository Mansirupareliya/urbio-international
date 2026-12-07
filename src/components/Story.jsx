import Reveal from './Reveal';
import { useInView, useCountUp } from '../hooks/useInView';
import { Arrow, Jar, Leaf, Mortar, Sieve, Sun } from './Icons';

export function Ritual() {
  return (
    <section className="section ritual" id="ritual">
      <div className="container ritual__grid ritual__grid--solo">
        <Reveal variant="clip" className="ritual__card">
          <img src="/images/5.jpg" alt="Natural powder in a wooden bowl" className="ritual__img" />
          <div className="ritual__overlay" />
          <div className="ritual__copy">
            <p className="eyebrow eyebrow--light">The ritual</p>
            <h2 className="h2 h2--light">
              Wellness that <br />
              becomes a <em>ritual.</em>
            </h2>
            <p>One spoon a day. Simple steps, time-honoured herbs — made to fit effortlessly into your everyday.</p>
            <a href="#shop" className="link-arrow link-arrow--light">
              Explore collection <Arrow size={18} />
            </a>
          </div>
        </Reveal>
      </div>

    </section>
  );
}

const steps = [
  { Icon: Leaf, title: 'Hand Harvest', text: 'Gathered at peak potency from partner farms.' },
  { Icon: Sun, title: 'Shade Dried', text: 'Slow-dried to lock in colour and aroma.' },
  { Icon: Mortar, title: 'Stone Ground', text: 'Cool-milled in small batches, no heat.' },
  { Icon: Sieve, title: 'Twice Sifted', text: 'Silky, even texture that blends easily.' },
  { Icon: Jar, title: 'Sealed Fresh', text: 'Packed in glass within days of milling.' },
];

export function Process() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow">Farm to jar</p>
            <h2 className="h2">
              Five slow steps to <em>purity</em>
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className={`process__track ${inView ? 'is-visible' : ''}`}>
          <svg className="process__line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 20 C 125 0, 125 40, 250 20 S 375 0, 500 20 S 625 40, 750 20 S 875 0, 1000 20" />
          </svg>
          {steps.map(({ Icon, title, text }, i) => (
            <div className="step" key={title} style={{ '--i': i }}>
              <span className="step__num">0{i + 1}</span>
              <span className="step__icon">
                <Icon size={30} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label, start, delay }) {
  const n = useCountUp(value, start, 1800 + delay);
  return (
    <div className="stat">
      <strong>
        {n.toLocaleString('en-IN')}
        <span>{suffix}</span>
      </strong>
      <p>{label}</p>
    </div>
  );
}

export function Stats() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <section className="stats" ref={ref}>
      <img src="/images/4.jpg" alt="" className="stats__bg parallax-slow" />
      <div className="stats__shade" />
      <div className="container stats__grid">
        <Stat value={40} suffix="+" label="Partner farms" start={inView} delay={0} />
        <Stat value={100} suffix="+" label="Happy customers" start={inView} delay={200} />
        <Stat value={30} suffix="+" label="Countries shipped" start={inView} delay={400} />
        <Stat value={100} suffix="%" label="Natural ingredients" start={inView} delay={600} />
      </div>
    </section>
  );
}
