import React from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import WorkCaption from '../components/WorkCaption';
import usePageTitle from '../components/usePageTitle';
import { listTitle, shuffledArtworks } from '../data/artworks';
import nav from '../data/navigation.json';
import ui from '../data/ui.json';
import './Artists.css';

// Each work as a wide image with its caption and short text below it.
const Artists = () => {
  const t = useT();
  usePageTitle(t(nav.artists));

  return (
    <div className="page artists">
      <header className="wrap artists__header">
        <h1 className="page-title">
          <Markdown inline>{t(listTitle)}</Markdown>
        </h1>
      </header>

      <ol className="artists__list wrap">
        {shuffledArtworks.map((work) => (
          <li key={work.slug} className="artist-entry">
            <Link to={`/konstnarer/${work.slug}`} className="artist-entry__image" tabIndex={-1} aria-hidden="true">
              <img
                src={work.card.src}
                width={work.card.width}
                height={work.card.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </Link>
            <div className="artist-entry__body grid">
              <Link to={`/konstnarer/${work.slug}`} className="artist-entry__title">
                <WorkCaption title={t(work.list.title)} as="h2" className="work-caption--large" />
              </Link>
              <div className="artist-entry__text">
                <div className="prose">
                  <Markdown>{t(work.list.text)}</Markdown>
                </div>
                <Link to={`/konstnarer/${work.slug}`} className="arrow-link artist-entry__more">
                  {t(ui.readMore)}
                  <span className="visually-hidden">: {t(work.list.title).replace(/[*_]/g, '')}</span>
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Artists;
