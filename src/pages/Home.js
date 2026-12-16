import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../contexts/LanguageContext';
import { HeaderOverlayContext } from '../components/SiteHeader';
import BackgroundVideo, { autoplayAllowed, VIDEO_ID } from '../components/BackgroundVideo';
import Markdown from '../components/Markdown';
import AppBadges from '../components/AppBadges';
import WorkCaption from '../components/WorkCaption';
import usePageTitle from '../components/usePageTitle';
import { listTitle, shuffledArtworks } from '../data/artworks';
import data from '../data/home.json';
import ui from '../data/ui.json';
import './Home.css';

const FILMS = [
  { id: VIDEO_ID, title: 'Vävda rum: Artworks by Pastelae, SONG, Åsa Cederqvist & more' },
  { id: 825080696, title: 'Vävda Rum – Sveriges största utställning med offentlig virtuell konst' },
];

const Home = () => {
  const t = useT();
  usePageTitle('');
  const { setOverlay } = useContext(HeaderOverlayContext);
  const hero = useRef(null);
  const headerSentinel = useRef(null);
  const videoWindow = useRef(null);

  const [videoEnabled, setVideoEnabled] = useState(autoplayAllowed);
  const [userPaused, setUserPaused] = useState(false);
  const [videoInView, setVideoInView] = useState(true);

  // Light header while the hero video is behind it.
  useEffect(() => {
    const sentinel = headerSentinel.current;
    if (!sentinel) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setOverlay(entry.isIntersecting || entry.boundingClientRect.top > 0);
    });
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      setOverlay(false);
    };
  }, [setOverlay]);

  // Only keep the video running while some part of it is actually uncovered.
  useEffect(() => {
    const targets = [hero.current, videoWindow.current].filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setVideoInView(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const toggleVideo = () => {
    if (!videoEnabled) {
      setVideoEnabled(true);
      setUserPaused(false);
    } else {
      setUserPaused((paused) => !paused);
    }
  };
  const videoRunning = videoEnabled && !userPaused;

  const [lead, ...paragraphs] = t(data.body).split(/\n\s*\n/);

  return (
    <>
      <BackgroundVideo
        poster="/images/video-poster.webp"
        enabled={videoEnabled}
        playing={videoRunning && videoInView}
      />

      <section className="hero" ref={hero} aria-labelledby="hero-title">
        <div className="hero__scrim" />
        <div className="hero__content wrap">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-sans">{t(data.titleBold)}</span>{' '}
            <span className="hero__title-italic">{t(data.titleCursive)}</span>
          </h1>
          <p className="hero__dates">{t(ui.dates)}</p>
        </div>
        <div className="hero__controls wrap">
          <a className="hero__control" href="#film">
            {t(ui.watchFilm)}
            <span aria-hidden="true">↓</span>
          </a>
          <button type="button" className="hero__control" onClick={toggleVideo}>
            {videoRunning ? t(ui.pauseVideo) : t(ui.playVideo)}
          </button>
        </div>
        <div className="hero__header-sentinel" ref={headerSentinel} />
      </section>

      <div className="sheet">
        <section className="intro wrap grid">
          <div className="intro__text">
            <div className="lead">
              <Markdown>{lead}</Markdown>
            </div>
            <div className="prose">
              <Markdown>{paragraphs.join('\n\n')}</Markdown>
            </div>
          </div>
          <aside className="intro__aside">
            <Link to="/vardar" className="arrow-link intro__map-link">
              {t(data.mapLink)}
              <span aria-hidden="true"> →</span>
            </Link>
            <AppBadges />
          </aside>
        </section>
      </div>

      <div className="video-window" ref={videoWindow} aria-hidden="true" />

      <div className="sheet">
        <section className="works wrap" aria-labelledby="works-title">
          <div className="section-head">
            <h2 id="works-title" className="section-title">
              <Markdown inline>{t(listTitle)}</Markdown>
            </h2>
            <Link to="/konstnarer" className="arrow-link">
              {t(ui.allArtists)}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
          <ul className="works__grid">
            {shuffledArtworks.map((work) => (
              <li key={work.slug}>
                <Link to={`/konstnarer/${work.slug}`} className="work-card">
                  <div className="work-card__image">
                    <img
                      src={work.card.src}
                      width={work.card.width}
                      height={work.card.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <WorkCaption title={t(work.list.title)} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="film" className="films wrap" aria-labelledby="film-title">
          <div className="section-head">
            <h2 id="film-title" className="section-title">
              {t(ui.film)}
            </h2>
          </div>
          <div className="films__grid">
            {FILMS.map((film) => (
              <div className="embed" key={film.id}>
                <iframe
                  src={`https://player.vimeo.com/video/${film.id}?dnt=1`}
                  title={film.title}
                  loading="lazy"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
