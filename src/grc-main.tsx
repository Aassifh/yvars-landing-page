import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import GrcApp from './GrcApp.tsx';
import { LocaleProvider } from './lib/LocaleContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <GrcApp />
    </LocaleProvider>
  </StrictMode>,
);
