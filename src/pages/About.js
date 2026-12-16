import React from 'react';
import { useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';
import data from '../data/about.json';
import nav from '../data/navigation.json';
import './About.css';

const SECTIONS = [
  { id: 'rsk', title: data.rskTitle, text: data.rskText },
  {
    id: 'untold-garden',
    title: data.untoldGardenTitle,
    text: data.untoldGardenText,
    image: { src: '/images/artists/untoldgarden.webp', width: 1280, height: 720, alt: 'Untold Garden' },
  },
  {
    id: 'ulrika-flink',
    title: data.ulrikaFlinkTitle,
    text: data.ulrikaFlinkText,
    image: { src: '/images/ulrikaflink.webp', width: 1024, height: 685, alt: 'Ulrika Flink' },
  },
];

const About = () => {
  const t = useT();
  usePageTitle(t(nav.about));
  const [lead, ...paragraphs] = t(data.aboutText).split(/\n\s*\n/);

  return (
    <div className="page about">
      <header className="wrap about__header">
        <h1 className="page-title">
          <Markdown inline>{t(data.aboutTitle)}</Markdown>
        </h1>
      </header>

      <div className="wrap grid about__intro">
        <div className="about__intro-text">
          <div className="lead">
            <Markdown>{lead}</Markdown>
          </div>
          <div className="prose about__prose">
            <Markdown>{paragraphs.join('\n\n')}</Markdown>
          </div>
        </div>
      </div>

      {SECTIONS.map((section) => (
        <section key={section.id} className="wrap grid about__section" aria-labelledby={`about-${section.id}`}>
          <h2 id={`about-${section.id}`} className="section-title about__section-title">
            <Markdown inline>{t(section.title)}</Markdown>
          </h2>
          <div className="about__section-body">
            {section.image && (
              <img
                className="about__image"
                src={section.image.src}
                width={section.image.width}
                height={section.image.height}
                alt={section.image.alt}
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="prose">
              <Markdown>{t(section.text)}</Markdown>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default About;
