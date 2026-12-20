import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;

if (rootElement.hasChildNodes()) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

const hideAppLoader = () => {
  const loader = document.getElementById('app-loader');
  if (!loader || loader.classList.contains('is-hidden')) return;
  loader.classList.add('is-hidden');
  window.setTimeout(() => loader.remove(), 320);
};

// Dismiss once styles have painted after React mounts/hydrates
requestAnimationFrame(() => {
  requestAnimationFrame(hideAppLoader);
});
window.addEventListener('load', hideAppLoader, { once: true });

