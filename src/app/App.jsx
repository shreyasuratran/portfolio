import { HashRouter } from 'react-router-dom';
import AppRoutes from './routes.jsx';

// HashRouter: GitHub Pages has no SPA fallback, so deep links would 404 with
// BrowserRouter. Routes: /, /#/lab, /#/work/:slug, /#/thinking/:slug.
export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
