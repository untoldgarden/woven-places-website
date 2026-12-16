import React from 'react';
import { useT } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';
import data from '../data/faq.json';
import nav from '../data/navigation.json';
import './Faq.css';

const FAQ = () => {
  const t = useT();
  usePageTitle(t(nav.faq));

  return (
    <div className="page faq">
      <header className="wrap grid faq__header">
        <h1 className="page-title faq__title">
          <Markdown inline>{t(data.faqTitle)}</Markdown>
        </h1>
        <div className="lead faq__intro">
          <Markdown>{t(data.faqText)}</Markdown>
        </div>
      </header>

      <dl className="wrap faq__list">
        {data.faq.map((item) => (
          <div key={item.id} className="grid faq__item">
            <dt className="faq__question">
              <Markdown inline>{t(item.question)}</Markdown>
            </dt>
            <dd className="faq__answer prose">
              <Markdown>{t(item.answer)}</Markdown>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default FAQ;
