// Ensure window.fetch has both getter and setter across all iframe / browser contexts
try {
  if (typeof window !== 'undefined' && window.fetch) {
    const origFetch = window.fetch.bind(window);
    let currentFetch = origFetch;
    Object.defineProperty(window, 'fetch', {
      get: () => currentFetch,
      set: (fn) => {
        currentFetch = fn;
      },
      configurable: true,
      enumerable: true,
    });
  }
} catch {
  // Pass if already configured
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

