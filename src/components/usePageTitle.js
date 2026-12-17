import { useEffect } from 'react';

const SITE = 'Vävda rum';

// Sets the browser tab title, e.g. "Konstnärer – Vävda rum".
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} – ${SITE}` : SITE;
  }, [title]);
};

export default usePageTitle;
