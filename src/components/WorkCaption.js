import React from 'react';
import Markdown from './Markdown';
import { splitTitle } from '../data/artworks';

// "Artist" over "Work, year", from a title written as "Artist, *Work*, 2023".
const WorkCaption = ({ title, as: Heading = 'h3', className = '' }) => {
  const { artist, artistNote, work, year } = splitTitle(title);
  return (
    <Heading className={`work-caption ${className}`}>
      <span className="work-caption__artist">
        <Markdown inline>{artist}</Markdown>
      </span>
      {artistNote && (
        <span className="work-caption__note">
          (<Markdown inline>{artistNote}</Markdown>)
        </span>
      )}
      {work && (
        <span className="work-caption__work">
          <em>
            <Markdown inline>{work}</Markdown>
          </em>
          {year && <span className="work-caption__year">, {year}</span>}
        </span>
      )}
    </Heading>
  );
};

export default WorkCaption;
