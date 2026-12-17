import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import WorkCaption from '../components/WorkCaption';
import usePageTitle from '../components/usePageTitle';
import { shuffledArtworks, workTexts } from '../data/artworks';
import './Artists.css';

// Each work as a wide image with its caption and short text below it.
const Artists = () => {
  const c = useContent();
  const { ui } = c;
  usePageTitle(ui.nav.artists);

  return (
    <div className="page artists">
      <header className="wrap artists__header">
        <h1 className="page-title">
          <Markdown inline>{ui.artistsTitle}</Markdown>
        </h1>
      </header>

      <ol className="artists__list wrap">
        {shuffledArtworks.map((work) => {
          const texts = workTexts(c, work);
          return (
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
                <WorkCaption title={texts.listTitle} as="h2" className="work-caption--large" />
              </Link>
              <div className="artist-entry__text">
                <div className="prose">
                  <Markdown>{texts.short}</Markdown>
                </div>
                <Link to={`/konstnarer/${work.slug}`} className="arrow-link artist-entry__more">
                  {ui.readMore}
                  <span className="visually-hidden">: {texts.listTitle.replace(/[*_]/g, '')}</span>
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </div>
          </li>
          );
        })}
      </ol>
    </div>
  );
};

export default Artists;
