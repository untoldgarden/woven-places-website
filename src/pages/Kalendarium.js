import React from 'react';
import { useContent } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';

const Kalendarium = () => {
  const { calendar } = useContent();
  usePageTitle(calendar.title);

  return (
    <div className="page wrap">
      <h1 className="page-title">
        <Markdown inline>{calendar.title}</Markdown>
      </h1>
      <div className="lead" style={{ marginTop: 28 }}>
        <Markdown>{calendar.body}</Markdown>
      </div>
    </div>
  );
};

export default Kalendarium;
