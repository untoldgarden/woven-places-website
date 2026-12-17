import React from 'react';
import ReactMarkdown from 'react-markdown';

const isExternal = (href = '') => /^https?:\/\//i.test(href);

const components = {
  a: ({ node, href, children, ...props }) =>
    isExternal(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    ) : (
      <a href={href} {...props}>
        {children}
      </a>
    ),
};

// Renders the site's markdown texts. `inline` drops the wrapping <p>, for titles.
const Markdown = ({ children, inline = false }) => (
  <ReactMarkdown
    components={components}
    disallowedElements={inline ? ['p'] : undefined}
    unwrapDisallowed={inline}
  >
    {children || ''}
  </ReactMarkdown>
);

export default Markdown;
