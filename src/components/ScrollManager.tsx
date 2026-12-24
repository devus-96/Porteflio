import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** À chaque changement de page : remonte en haut, ou va à l'ancre (#about…) si présente. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
