import React, { useEffect } from 'react';
import { isIOS, isAndroid, isDesktop } from 'react-device-detect';
import { useT } from '../contexts/LanguageContext';
import AppBadges, { GOOGLE_PLAY_URL } from '../components/AppBadges';
import ui from '../data/ui.json';

// /app sends phones straight to the right app store.
const AppRouting = () => {
  const t = useT();

  useEffect(() => {
    if (isIOS) {
      window.location.href = 'https://apps.apple.com/se/app/v%C3%A4vda-rum/id1633434387';
    } else if (isAndroid) {
      window.location.href = GOOGLE_PLAY_URL;
    } else if (isDesktop) {
      window.location.href = 'https://www.vavdarum.se';
    }
  }, []);

  return (
    <div className="page wrap">
      <h1 className="page-title">{t(ui.appRouting)}</h1>
      <div style={{ marginTop: 32 }}>
        <AppBadges />
      </div>
    </div>
  );
};

export default AppRouting;
