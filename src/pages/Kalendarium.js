import React from 'react';
import { useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';
import data from '../data/calendar.json';

const Kalendarium = () => {
  const t = useT();
  usePageTitle(t(data.title));

  return (
    <div className="page wrap">
      <h1 className="page-title">
        <Markdown inline>{t(data.title)}</Markdown>
      </h1>
      <div className="lead" style={{ marginTop: 28 }}>
        <Markdown>{t(data.about)}</Markdown>
      </div>
    </div>
  );
};

export default Kalendarium;
