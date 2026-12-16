import React from 'react';
import { useT } from '../contexts/LanguageContext';
import AppBadges from './AppBadges';
import ui from '../data/ui.json';
import './SiteFooter.css';

const SOCIAL = [
  { url: 'https://www.instagram.com/sverigeskonstforeningar/', label: 'Instagram' },
  { url: 'https://www.facebook.com/SverigesKonstforeningar', label: 'Facebook' },
  { url: 'https://www.tiktok.com/@vavdarum', label: 'TikTok' },
];

const SiteFooter = () => {
  const t = useT();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner wrap grid">
        <div className="site-footer__about">
          <img
            className="site-footer__wordmark"
            src="/images/vavdarum.webp"
            alt="Vävda rum"
            width="2835"
            height="687"
            loading="lazy"
          />
          <p className="site-footer__credit">{t(ui.credit)}</p>
        </div>

        <div className="site-footer__col">
          <h2 className="label">{t(ui.downloadApp)}</h2>
          <AppBadges />
        </div>

        <div className="site-footer__col">
          <h2 className="label">{t(ui.follow)}</h2>
          <ul className="site-footer__social">
            {SOCIAL.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__partners">
          <h2 className="visually-hidden">{t(ui.partners)}</h2>
          <a href="https://www.sverigeskonstforeningar.nu/" target="_blank" rel="noopener noreferrer">
            <img
              className="site-footer__logo site-footer__logo--rsk"
              src="/images/sverigeskonstforeningar.webp"
              alt="Riksförbundet Sveriges Konstföreningar"
              width="2049"
              height="310"
              loading="lazy"
            />
          </a>
          <a href="https://postkodstiftelsen.se/" target="_blank" rel="noopener noreferrer">
            <img
              className="site-footer__logo site-footer__logo--postkod"
              src="/images/postkodsstiftelsen.webp"
              alt="Postkodstiftelsen"
              width="1733"
              height="860"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
