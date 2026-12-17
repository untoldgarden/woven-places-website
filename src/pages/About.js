import React from 'react';
import { useContent } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';
import './About.css';

// Pictures for the sections in about.md, matched by their heading.
const IMAGES = [
  { match: 'Untold Garden', src: '/images/artists/untoldgarden.webp', width: 1280, height: 720 },
  { match: 'Ulrika Flink', src: '/images/ulrikaflink.webp', width: 1024, height: 685 },
];
const imageFor = (title) => IMAGES.find((image) => title.includes(image.match));
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const About = () => {
  const { about, ui } = useContent();
  usePageTitle(ui.nav.about);
  const [lead, ...paragraphs] = about.intro.split(/\n\s*\n/);

  return (
    <div className="page about">
      <header className="wrap about__header">
        <h1 className="page-title">
          <Markdown inline>{about.title}</Markdown>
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

      {about.sections.map((section) => {
        const id = `about-${slugify(section.title)}`;
        const image = imageFor(section.title);
        return (
          <section key={id} className="wrap grid about__section" aria-labelledby={id}>
            <h2 id={id} className="section-title about__section-title">
              <Markdown inline>{section.title}</Markdown>
            </h2>
            <div className="about__section-body">
              {image && (
                <img
                  className="about__image"
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.match}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="prose">
                <Markdown>{section.body}</Markdown>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default About;
