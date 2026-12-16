import React, { useContext } from 'react';
import { LanguageContext, useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import AppBadges from '../components/AppBadges';
import usePageTitle from '../components/usePageTitle';
import data from '../data/hosts.json';
import nav from '../data/navigation.json';
import './Hosts.css';

const MAP_URL = 'https://www.google.com/maps/d/u/0/embed?mid=1oVypZQL6qjo8jc1i4V_PQgM2Eg55M4Q&ehbc=2E312F';

// "2023-05-20T13:00" → "20 maj 2023 kl 13:00" / "20 May 2023 at 13:00".
// Falls back to the old "date kl time" form if the value is not a date.
const formatTime = (value, language, separator) => {
  if (!value) return '';
  const hasTime = value.includes('T');
  // Parse as local time; a bare date would otherwise be read as UTC midnight.
  const date = new Date(hasTime ? value : `${value}T00:00`);
  if (Number.isNaN(date.getTime())) return value.replace('T', separator);
  const locale = language === 'sv' ? 'sv-SE' : 'en-GB';
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  if (!hasTime) return day;
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(date);
  return `${day}${separator}${time}`;
};

const Hosts = () => {
  const t = useT();
  const { language } = useContext(LanguageContext);
  usePageTitle(t(nav.hosts));

  return (
    <div className="page hosts">
      <header className="wrap grid hosts__header">
        <h1 className="page-title hosts__title">
          <Markdown inline>{t(data.hostsTitle)}</Markdown>
        </h1>
        <div className="hosts__intro">
          <div className="lead">
            <Markdown>{t(data.hostsText)}</Markdown>
          </div>
          <AppBadges className="hosts__badges" />
        </div>
      </header>

      <div className="wrap">
        <div className="hosts__map">
          <iframe src={MAP_URL} title={t(data.hostsTitle)} loading="lazy" />
        </div>
      </div>

      <section className="wrap hosts__list-section" aria-labelledby="hosts-list-title">
        <h2 id="hosts-list-title" className="section-title hosts__list-title">
          <Markdown inline>{t(data.hostsListTitle)}</Markdown>
        </h2>
        <ul className="hosts__list">
          {data.hosts.map((host) => {
            const url = t(host.url).trim();
            const name = t(host.name).trim();
            return (
              <li key={`${name}-${t(host.address)}`} className="host">
                <p className="host__place">{t(host.address).trim()}</p>
                <p className="host__name">
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </p>
                {host.events && host.events.length > 0 && (
                  <div className="host__events">
                    <p className="host__events-title">{t(data.hostEvenListTitle)}</p>
                    <ul>
                      {host.events.map((event, index) => (
                        <li key={index}>
                          {t(event.name) && <span className="host__event-name">{t(event.name).trim()}</span>}
                          {t(event.time) && (
                            <span className="host__event-time">
                              {formatTime(t(event.time), language, t(data.timeSeparator))}
                            </span>
                          )}
                          {t(event.url) && <span className="host__event-place">{t(event.url).trim()}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default Hosts;
