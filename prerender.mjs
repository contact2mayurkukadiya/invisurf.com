import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const clientDist = path.resolve(process.cwd(), 'dist/client');
const serverDist = path.resolve(process.cwd(), 'dist/server');
const rootDist = path.resolve(process.cwd(), 'dist');

const templatePath = path.join(clientDist, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.log('[prerender] No client template found, skipping prerender.');
  process.exit(0);
}

const template = fs.readFileSync(templatePath, 'utf-8');
const entryServerPath = path.join(serverDist, 'entry-server.js');

if (!fs.existsSync(entryServerPath)) {
  console.log('[prerender] No entry-server.js found, skipping prerender.');
  process.exit(0);
}

const { render } = await import(pathToFileURL(entryServerPath).href);

const routes = [
  '/',
  '/features',
  '/download',
  '/about',
  '/contact',
  '/privacy',
  '/release-notes'
];

const injectSsrHtml = (tmpl, appHtml, headTags) => {
  const headMetaRegex = /<!--head-meta-start-->[\s\S]*?<!--head-meta-end-->/;
  let html = tmpl;
  if (headMetaRegex.test(html)) {
    html = html.replace(headMetaRegex, headTags);
  } else {
    html = html.replace('<!--head-tags-->', headTags);
  }

  if (html.includes('<!--app-html-->')) {
    html = html.replace('<!--app-html-->', appHtml);
  } else {
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  }

  return html;
};

for (const route of routes) {
  try {
    const { html: appHtml, head: headTags } = render(route);
    const rendered = injectSsrHtml(template, appHtml, headTags);

    const relativePath = route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html');

    // Write to clientDist
    const clientDest = path.join(clientDist, relativePath);
    fs.mkdirSync(path.dirname(clientDest), { recursive: true });
    fs.writeFileSync(clientDest, rendered);

    // Also write to rootDist
    const rootDest = path.join(rootDist, relativePath);
    fs.mkdirSync(path.dirname(rootDest), { recursive: true });
    fs.writeFileSync(rootDest, rendered);

    console.log(`[prerender] Rendered SSR page: ${route} -> ${relativePath}`);
  } catch (err) {
    console.error(`[prerender] Failed to prerender ${route}:`, err);
  }
}
console.log('[prerender] SSR prerendering completed successfully.');
