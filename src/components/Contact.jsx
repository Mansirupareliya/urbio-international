import { useState } from 'react';
import Reveal from './Reveal';
import { Arrow } from './Icons';
import { products } from '../data/products';

/*
 * EDIT THESE with your real business details.
 * `whatsapp` = full number with country code, digits only (e.g. 919876543210).
 */
export const CONTACT = {
  company: 'Urbio International',
  address: ['Surat, Gujarat', 'India'],
  phone: '+91 89803 00088',
  whatsapp: '918980300088',
  email: 'omindisutries@gmail.com',
  instagram: 'https://www.instagram.com/urbiointernational/',
  hours: 'Mon – Sat · 9:30 am – 6:30 pm IST',
};

const ENQUIRY = ['Bulk / export order', 'Wholesale & distribution', 'Retail order', 'Samples', 'Other'];

const Ico = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const icons = {
  pin: <Ico d={<><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>} />,
  phone: <Ico d={<path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />} />,
  mail: <Ico d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 7 8.5-7" /></>} />,
  clock: <Ico d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} />,
  chat: <Ico d={<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1L4 20Z" />} />,
};

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    type: ENQUIRY[0],
    product: products[0]?.name ?? '',
    quantity: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null); // 'email' | 'whatsapp'

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'Please enter a valid email address.';
    if (form.message.trim().length < 10) return 'Please tell us a little about your enquiry (10+ characters).';
    return '';
  };

  const body = () => {
    const line = (label, v) => (v.trim() ? [`${label}: ${v.trim()}`] : []);
    return [
      ...line('Name', form.name),
      ...line('Company', form.company),
      ...line('Email', form.email),
      ...line('Phone', form.phone),
      ...line('Country', form.country),
      ...line('Enquiry', form.type),
      ...line('Product', form.product),
      ...line('Quantity', form.quantity),
      '',
      form.message.trim(),
    ].join('\n');
  };

  const send = (via) => (e) => {
    e?.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);
    setError('');
    const subject = `${form.type} – ${form.product}`;
    if (via === 'whatsapp') {
      window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body()}`)}`, '_blank', 'noopener');
    } else {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`;
    }
    setSent(via);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="h2">
              Contact <em>us</em>
            </h2>
            <p className="contact__intro">
              Bulk and export orders, wholesale partnerships, samples or a simple question — our team replies within one
              working day.
            </p>
          </Reveal>
        </div>

        <div className="contact__grid">
          <Reveal variant="left" className="contact__info">
            <p className="contact__brand">{CONTACT.company}</p>
            <span className="contact__ornament" aria-hidden="true">
              <i />
              <b />
              <i />
            </span>
            <ul className="contact__list">
              <li>
                <span className="contact__icon">{icons.pin}</span>
                <div>
                  <small>Visit us</small>
                  {CONTACT.address.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </div>
              </li>
              <li>
                <span className="contact__icon">{icons.phone}</span>
                <div>
                  <small>Call us</small>
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact__icon">{icons.mail}</span>
                <div>
                  <small>Email us</small>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </li>
              <li>
                <span className="contact__icon">{icons.clock}</span>
                <div>
                  <small>Working hours</small>
                  <span>{CONTACT.hours}</span>
                </div>
              </li>
            </ul>
            <a className="contact__wa" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">
              {icons.chat} Chat on WhatsApp
            </a>
          </Reveal>

          <Reveal variant="right" delay={120} className="contact__card">
            {sent ? (
              <div className="contact__done">
                <span className="rate__check" aria-hidden="true">
                  <svg viewBox="0 0 52 52">
                    <circle cx="26" cy="26" r="24" />
                    <path d="M15 27l7 7 15-16" />
                  </svg>
                </span>
                <h3>Thank you, {form.name.split(' ')[0]}!</h3>
                <p>
                  {sent === 'whatsapp'
                    ? 'Your enquiry is ready in WhatsApp. Just press send there.'
                    : 'Your enquiry is ready in your email app. Just press send there.'}
                </p>
                <button type="button" className="rate__again" onClick={() => setSent(null)}>
                  Back to the form
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={send('email')} noValidate>
                <h3>Send an enquiry</h3>
                <div className="contact__row">
                  <label className="rate__field">
                    <span>Full name *</span>
                    <input value={form.name} onChange={set('name')} autoComplete="name" />
                  </label>
                  <label className="rate__field">
                    <span>Company</span>
                    <input value={form.company} onChange={set('company')} autoComplete="organization" />
                  </label>
                </div>
                <div className="contact__row">
                  <label className="rate__field">
                    <span>Email *</span>
                    <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                  </label>
                  <label className="rate__field">
                    <span>Phone / WhatsApp</span>
                    <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                  </label>
                </div>
                <div className="contact__row">
                  <label className="rate__field">
                    <span>Enquiry type</span>
                    <select value={form.type} onChange={set('type')}>
                      {ENQUIRY.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="rate__field">
                    <span>Country</span>
                    <input value={form.country} onChange={set('country')} autoComplete="country-name" />
                  </label>
                </div>
                <div className="contact__row">
                  <label className="rate__field">
                    <span>Product</span>
                    <select value={form.product} onChange={set('product')}>
                      {products.map((p) => (
                        <option key={p.id}>{p.name}</option>
                      ))}
                      <option>Multiple products</option>
                    </select>
                  </label>
                  <label className="rate__field">
                    <span>Quantity</span>
                    <input value={form.quantity} onChange={set('quantity')} placeholder="e.g. 500 kg" />
                  </label>
                </div>
                <label className="rate__field">
                  <span>Message *</span>
                  <textarea value={form.message} onChange={set('message')} rows={4} placeholder="Tell us what you need…" />
                </label>

                {error && (
                  <p className="rate__error" role="alert">
                    {error}
                  </p>
                )}

                <div className="contact__actions">
                  <button type="submit" className="btn btn--dark">
                    Send by email <Arrow size={16} />
                  </button>
                  <button type="button" className="contact__wa contact__wa--btn" onClick={send('whatsapp')}>
                    {icons.chat} Send on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
