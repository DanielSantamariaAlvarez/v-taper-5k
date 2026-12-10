/// <reference types="vite/client" />
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';

// Mounts the V-Taper 5K React application into the DOM root
export function mountApplication(): void {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root DOM element #root not found');
  }

  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// Registers the offline Service Worker so the app works without mobile data at the gym
export function registerOfflineServiceWorker(): void {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !import.meta.env.PROD
  ) {
    return;
  }

  window.addEventListener('load', () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker.register(swUrl).catch(() => {
      // Silently ignore registration errors in unsupported environments
    });
  });
}

mountApplication();
registerOfflineServiceWorker();
