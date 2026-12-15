import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import faviconLogo from '../assets/Sigle_Fond_BeigeS_HD.svg';
import PatientTunnelPage from './metcare-patient-tunnel/PatientTunnelPage';
import { MetconnectRedirect } from './metcare-patient-tunnel/metconnect';
import { LanguageProvider } from './metcare-patient-tunnel/i18n';
import MetaPixelRouteTracker from './utils/MetaPixelRouteTracker';
import ScrollToTopOnRouteChange from './ScrollToTopOnRouteChange';

function AppRoutes() {
  return (
    <LanguageProvider>
      <Routes>
        
        <Route path="/" element={<PatientTunnelPage />} />
        {/* The form and the booking calendar moved to METCARE® CONNECT: old links land there. */}
        <Route path="/demande" element={<MetconnectRedirect cta="demande" />} />
        <Route path="/profil" element={<MetconnectRedirect cta="profil" />} />
        <Route path="/landingpage2" element={<Navigate to="/" replace />} />
        <Route path="/landingpage2/demande" element={<Navigate to="/demande" replace />} />
        <Route path="/landingpage2/profil" element={<Navigate to="/profil" replace />} />
        <Route path="/masterclass-metcare" element={<Navigate to="/" replace />} />
        <Route path="/masterclass-metcare/demande" element={<Navigate to="/demande" replace />} />
        <Route path="/masterclass-metcare/profil" element={<Navigate to="/profil" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LanguageProvider>
  );
}

export default function App() {
  useEffect(() => {
    document.title = 'Recovery METCARE';
    const faviconLinks = [
      { rel: 'icon', type: 'image/svg+xml' },
      { rel: 'shortcut icon', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon' },
    ];

    faviconLinks.forEach(({ rel, type }) => {
      let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = rel;
        document.head.appendChild(link);
      }

      if (type) {
        link.type = type;
      }

      link.href = faviconLogo;
    });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <MetaPixelRouteTracker />
      <AppRoutes />
    </BrowserRouter>
  );
}
