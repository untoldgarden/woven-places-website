import React from 'react';
import './AppBadges.css';

export const APP_STORE_URL = 'https://apps.apple.com/us/app/v%C3%A4vda-rum/id1633434387';
export const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.untoldgarden.wovenplaces&hl=en&gl=US';

const AppBadges = ({ className = '' }) => (
  <ul className={`app-badges ${className}`}>
    <li>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        <img src="/images/appstore.png" alt="Download on the App Store" width="1914" height="512" />
      </a>
    </li>
    <li>
      <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
        <img src="/images/googleplay.png" alt="Get it on Google Play" width="1914" height="512" />
      </a>
    </li>
  </ul>
);

export default AppBadges;
