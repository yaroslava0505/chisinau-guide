import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { INITIAL_ARTICLES } from './data/articles';
import { parsePath } from './router';
import { articleSlugsFor, preloadArticles } from './utils/fullArticles';
import './index.css';

/**
 * A page that opens on an article waits for its text, so the reader goes from
 * the loading blocks (see index.html) straight to the article. If the text
 * cannot be fetched, the app starts anyway and deals with it.
 */
const start = () =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

preloadArticles(articleSlugsFor(parsePath(window.location.pathname), INITIAL_ARTICLES)).then(start, start);
