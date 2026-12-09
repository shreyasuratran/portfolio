import { MotionConfig } from 'framer-motion';
import { HashRouter } from 'react-router-dom';
import { LenisProvider } from '../hooks/useLenis.jsx';
import AppRoutes from './routes.jsx';

// HashRouter: GitHub Pages has no SPA fallback, so deep links would 404 with
// BrowserRouter. Routes: /, /#/cafe.
export default function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <LenisProvider>
          <AppRoutes />
        </LenisProvider>
      </MotionConfig>
    </HashRouter>
  );
}
