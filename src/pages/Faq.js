import React from 'react';
import { useContent } from '../contexts/LanguageContext';
import Markdown from '../components/Markdown';
import usePageTitle from '../components/usePageTitle';
import './Faq.css';

const FAQ = () => {
  const { faq, ui } = useContent();
  usePageTitle(ui.nav.faq);

  return (
    <div className="page faq">
      <header className="wrap grid faq__header">
        <h1 className="page-title faq__title">
          <Markdown inline>{faq.title}</Markdown>
        </h1>
        <div className="lead faq__intro">
          <Markdown>{faq.intro}</Markdown>
        </div>
      </header>

      <dl className="wrap faq__list">
        {faq.sections.map((item) => (
          <div key={item.title} className="grid faq__item">
            <dt className="faq__question">
              <Markdown inline>{item.title}</Markdown>
            </dt>
            <dd className="faq__answer prose">
              <Markdown>{item.body}</Markdown>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default FAQ;
