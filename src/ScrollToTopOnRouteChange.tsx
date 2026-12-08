import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollPageToTop } from './lenisControl';

/** Every new page (home → /demande → /profil…) opens at the top. */
export default function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    scrollPageToTop();
  }, [pathname]);
  return null;
}
