import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import SmoothScrollProvider from './SmoothScrollProvider.tsx';
import './index.css';
import { initMetaPixel } from './utils/metaPixel';
import { initGa } from './utils/ga';

// Meta Pixel init + first PageView (eventID shared with the Conversions API).
initMetaPixel();
initGa();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmoothScrollProvider>
      <App />
    </SmoothScrollProvider>
  </StrictMode>,
);
