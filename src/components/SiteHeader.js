import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LanguageContext, useContent } from '../contexts/LanguageContext';
import './SiteHeader.css';

// Pages with a full-screen video (the start page) switch the header to its
// light-on-dark "overlay" look while the video is behind it.
export const HeaderOverlayContext = createContext({ overlay: false, setOverlay: () => {} });

const LINKS = [
  { to: '/konstnarer', label: 'artists' },
  { to: '/vardar', label: 'hosts' },
  { to: '/om', label: 'about' },
  { to: '/faq', label: 'faq' },
];

const SiteHeader = () => {
  const { ui } = useContent();
  const { language, setLanguage } = useContext(LanguageContext);
  const { overlay } = useContext(HeaderOverlayContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButton = useRef(null);
  const menuPanel = useRef(null);

  // Close the menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const button = menuButton.current;
    document.body.classList.add('menu-open');
    menuPanel.current?.querySelector('a, button')?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
      button?.focus();
    };
  }, [menuOpen]);

  const toggleLanguage = () => setLanguage(language === 'en' ? 'sv' : 'en');

  const languageButton = (
    <button
      type="button"
      className="site-header__lang"
      onClick={toggleLanguage}
      lang={language === 'en' ? 'sv' : 'en'}
      aria-label={ui.switchLanguageLabel}
    >
      {ui.switchLanguage}
    </button>
  );

  const classes = ['site-header'];
  if (overlay && !menuOpen) classes.push('site-header--overlay');
  if (menuOpen) classes.push('site-header--menu-open');

  return (
    <header className={classes.join(' ')}>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <div className="site-header__bar">
        <Link to="/" className="site-header__wordmark" aria-label={ui.homeLink}>
          <img src="/images/vavdarum.webp" alt="" width="2835" height="687" className="wordmark wordmark--dark" />
          <img src="/images/vavdarum-white.webp" alt="" width="2835" height="687" className="wordmark wordmark--light" />
        </Link>

        <nav className="site-header__nav" aria-label={ui.mainNav}>
          <ul>
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{ui.nav[link.label]}</NavLink>
              </li>
            ))}
            <li>{languageButton}</li>
          </ul>
        </nav>

        <button
          type="button"
          ref={menuButton}
          className="site-header__menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? ui.close : ui.menu}
        </button>
      </div>

      <div id="site-menu" className="site-menu" ref={menuPanel} hidden={!menuOpen}>
        <nav aria-label={ui.mainNav}>
          <ul>
            <li>
              <NavLink to="/" end>
                {ui.nav.home}
              </NavLink>
            </li>
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{ui.nav[link.label]}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {languageButton}
      </div>
    </header>
  );
};

export default SiteHeader;
