import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getPageSeo, generateSeoHtmlHead } from './seoData';

export function render(url: string) {
  const path = url.split('?')[0] || '/';
  const html = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  );

  const seo = getPageSeo(path);
  const head = generateSeoHtmlHead(seo);

  return { html, head, seo };
}
