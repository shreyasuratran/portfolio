import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { withViewTransition } from '../app/scrollTo.js';

// navigate(), cross-faded with the View Transitions API where supported.
export default function useRouteTransition() {
  const navigate = useNavigate();
  return (to) => withViewTransition(() => flushSync(() => navigate(to)));
}
