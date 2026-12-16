import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {installGlobalModalScrollLock} from './utils/bodyScrollLock';

installGlobalModalScrollLock();
if (typeof document !== 'undefined') {
  document.documentElement.classList.remove('fga-js-booting');
}
if (typeof window !== 'undefined' && (window as unknown as { __fgaBootTimer?: number }).__fgaBootTimer) {
  window.clearTimeout((window as unknown as { __fgaBootTimer?: number }).__fgaBootTimer);
}
createRoot(document.getElementById('root')!).render(<App />);
