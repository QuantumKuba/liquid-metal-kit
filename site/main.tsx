import { createRoot, hydrateRoot } from 'react-dom/client';
import { App, open } from './App';
import './site.css';

const root = document.getElementById('root') as HTMLElement;
void open(location.pathname).then((start) => {
  // Built pages arrive already written. In development there is nothing to take over.
  if (root.firstElementChild) hydrateRoot(root, <App start={start} />); else createRoot(root).render(<App start={start} />);
  const at = location.hash && document.getElementById(location.hash.slice(1));
  if (at) at.scrollIntoView();
});
