import { useEffect, useState } from 'react';
import { Close, Gift, Menu, Search, Truck, User } from './Icons';
import { products } from '../data/products';

export function AnnouncementBar() {
  const items = [
    [Truck, 'Free shipping on orders over ₹999'],
    [Gift, 'Complimentary herbal sample with every order'],
    [Truck, 'Worldwide delivery to 30+ countries'],
    [Gift, 'Use code PURE10 for 10% off your first ritual'],
  ];
  const row = items.map(([Icon, text], i) => (
    <span className="announce__item" key={i}>
      <Icon size={16} /> {text}
    </span>
  ));
  return (
    <div className="announce" role="region" aria-label="Offers">
      <div className="announce__track">
        {row}
        {row}
      </div>
    </div>
  );
}

const nav = [
  { label: 'Shop', href: '#shop', mega: true },
  { label: 'Best Sellers', href: '#shop' },
  { label: 'Our Process', href: '#process' },
  { label: 'Our Story', href: '#film' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <button className="icon-btn header__burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu />
        </button>

        <a href="#top" className="logo logo--img" aria-label="Urbio International home">
          <img src="/logo.png" alt="Urbio International" width="926" height="351" />
        </a>

        <nav className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
          <button className="icon-btn nav__close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <Close />
          </button>
          <ul className="nav__list">
            {nav.map((item, i) => (
              <li key={item.label} className={item.mega ? 'nav__item has-mega' : 'nav__item'} style={{ '--i': i }}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                  {item.mega && <span className="nav__caret" />}
                </a>
                {item.mega && (
                  <div className="mega">
                    <div className="mega__cols">
                      <div>
                        <p className="mega__title">Products</p>
                        {products.map((p) => (
                          <a key={p.id} href="#shop" className="mega__link">
                            <span className="mega__dot" style={{ background: p.color }} />
                            {p.name}
                          </a>
                        ))}
                      </div>
                      <div>
                        <p className="mega__title">Shop by need</p>
                        {['Digestion', 'Cooking & Baking', 'Daily Wellness', 'Traditional Use'].map((n) => (
                          <a key={n} href="#spotlight" className="mega__link">
                            {n}
                          </a>
                        ))}
                      </div>
                    </div>
                    <a href="#shop" className="mega__feature">
                      <img src="/images/products/psyllium-2.jpg" alt="" />
                      <span>
                        <small>New in</small>
                        Psyllium Husk
                      </span>
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        {menuOpen && <div className="nav__scrim" onClick={() => setMenuOpen(false)} />}

        <div className="header__actions">
          <button className="icon-btn hide-sm" aria-label="Search">
            <Search />
          </button>
          <button className="icon-btn hide-sm" aria-label="Account">
            <User />
          </button>
        </div>
      </div>
    </header>
  );
}
