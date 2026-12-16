import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import WorkCaption from '../components/WorkCaption';
import usePageTitle from '../components/usePageTitle';
import { artworks, findArtwork, plainTitle } from '../data/artworks';
import nav from '../data/navigation.json';
import ui from '../data/ui.json';
import './ArtistPage.css';

// "Åsa Cederqvist, *Giga-annum*, 2023" → "Åsa Cederqvist"
const splitArtist = (title) => title.split(/, [*_]/)[0];

const Figure = ({ image, alt, className = '' }) => (
  <figure className={`artist__figure wrap ${className}`}>
    <img src={image.src} width={image.width} height={image.height} alt={alt} decoding="async" />
  </figure>
);

const ArtistPage = () => {
  const { slug } = useParams();
  const t = useT();
  const work = findArtwork(slug);
  const title = work ? plainTitle(t(work.page.title)) : '';
  usePageTitle(title);

  if (!work) return <Navigate to="/konstnarer" replace />;

  const index = artworks.indexOf(work);
  const previous = artworks[(index - 1 + artworks.length) % artworks.length];
  const next = artworks[(index + 1) % artworks.length];

  const [lead, ...paragraphs] = t(work.page.text).split(/\n\s*\n/);
  const mainImage = work.artwork || work.card;

  return (
    <article className="page artist">
      <header className="wrap artist__header">
        <p className="label artist__crumb">
          <Link to="/konstnarer">{t(nav.artists)}</Link>
        </p>
        <WorkCaption title={t(work.page.title)} as="h1" className="work-caption--page" />
      </header>

      <Figure image={mainImage} alt={title} />

      <div className="wrap grid artist__body">
        <div className="artist__text">
          <div className="lead">
            <Markdown>{lead}</Markdown>
          </div>
          {paragraphs.length > 0 && (
            <div className="prose artist__prose">
              <Markdown>{paragraphs.join('\n\n')}</Markdown>
            </div>
          )}
        </div>
        {work.page.links.length > 0 && (
          <ul className="artist__links">
            {work.page.links.map((link) => (
              <li key={link.url}>
                <a href={link.url.trim()} target="_blank" rel="noopener noreferrer" className="arrow-link">
                  {t(link.text)}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {work.artwork && (
        <Figure image={work.card} alt={plainTitle(t(work.list.title))} className="artist__figure--secondary" />
      )}

      <nav className="wrap artist__pager" aria-label={t(nav.artists)}>
        <Link to={`/konstnarer/${previous.slug}`} className="artist__pager-link" rel="prev">
          <span className="label">← {t(ui.previous)}</span>
          <span className="artist__pager-name">{plainTitle(splitArtist(t(previous.list.title)))}</span>
        </Link>
        <Link to="/konstnarer" className="arrow-link artist__pager-all">
          {t(ui.allArtists)}
        </Link>
        <Link to={`/konstnarer/${next.slug}`} className="artist__pager-link artist__pager-link--next" rel="next">
          <span className="label">{t(ui.next)} →</span>
          <span className="artist__pager-name">{plainTitle(splitArtist(t(next.list.title)))}</span>
        </Link>
      </nav>
    </article>
  );
};

export default ArtistPage;
