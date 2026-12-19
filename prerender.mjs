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

    // Write route/index.html
    const relativePath = route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html');
    const clientDest = path.join(clientDist, relativePath);
    fs.mkdirSync(path.dirname(clientDest), { recursive: true });
    fs.writeFileSync(clientDest, rendered);

    const rootDest = path.join(rootDist, relativePath);
    fs.mkdirSync(path.dirname(rootDest), { recursive: true });
    fs.writeFileSync(rootDest, rendered);

    // Also write route.html (e.g. features.html) for hosting environments that match direct filenames
    if (route !== '/') {
      const cleanFileName = `${route.slice(1)}.html`;
      fs.writeFileSync(path.join(clientDist, cleanFileName), rendered);
      fs.writeFileSync(path.join(rootDist, cleanFileName), rendered);
    }

    console.log(`[prerender] Rendered SSR page: ${route} -> ${relativePath}`);
  } catch (err) {
    console.error(`[prerender] Failed to prerender ${route}:`, err);
  }
}

// CRITICAL FOR VERCEL & STATIC HOSTING:
// Copy dist/client/assets into dist/assets so stylesheets and JS bundles are present in dist/
const clientAssetsDir = path.join(clientDist, 'assets');
const rootAssetsDir = path.join(rootDist, 'assets');
if (fs.existsSync(clientAssetsDir)) {
  fs.mkdirSync(rootAssetsDir, { recursive: true });
  fs.cpSync(clientAssetsDir, rootAssetsDir, { recursive: true });
  console.log('[prerender] Copied client assets to dist/assets successfully.');
}

// Copy public assets and subdirectories (e.g. svg icons, robots.txt, sitemap.xml, installers/)
// from dist/client to dist root
const clientFiles = fs.readdirSync(clientDist);
for (const file of clientFiles) {
  const src = path.join(clientDist, file);
  const dest = path.join(rootDist, file);
  if (file === 'assets' || routes.some((r) => r !== '/' && file === r.slice(1))) {
    continue;
  }
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.cpSync(src, dest, { recursive: true });
    console.log(`[prerender] Copied directory dist/client/${file} -> dist/${file}`);
  } else if (stat.isFile() && !fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
  }
}
console.log('[prerender] Copied client root files to dist root successfully.');

console.log('[prerender] SSR prerendering completed successfully.');
