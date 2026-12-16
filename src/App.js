import React, { useMemo, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import ScrollToTop from './components/ScrollToTop';
import SiteHeader, { HeaderOverlayContext } from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';
import Artists from './pages/Artists';
import ArtistPage from './pages/ArtistPage';
import Hosts from './pages/Hosts';
import About from './pages/About';
import AppRouting from './pages/AppRouting';
import Kalendarium from './pages/Kalendarium';
import FAQ from './pages/Faq';
import Workshops from './pages/Workshops';

function App() {
  const [overlay, setOverlay] = useState(false);
  const headerOverlay = useMemo(() => ({ overlay, setOverlay }), [overlay]);

  return (
    <Router>
      <ScrollToTop />
      <LanguageProvider>
        <HeaderOverlayContext.Provider value={headerOverlay}>
          <div className="app">
            <SiteHeader />
            <main id="main" tabIndex={-1}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/konstnarer" element={<Artists />} />
                <Route path="/konstnarer/:slug" element={<ArtistPage />} />
                <Route path="/vardar" element={<Hosts />} />
                <Route path="/om" element={<About />} />
                <Route path="/app" element={<AppRouting />} />
                <Route path="/kalendarium" element={<Kalendarium />} />
                <Route path="/workshops" element={<Workshops />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <SiteFooter />
          </div>
        </HeaderOverlayContext.Provider>
      </LanguageProvider>
    </Router>
  );
}

export default App;
