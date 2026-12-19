import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();
import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { sendInquiryEmail } from './src/server/mailer';
import { saveNotification } from './src/server/notify';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'invisurf-ssr',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  });

  // Contact form submission API
  app.post('/api/contact', async (req, res) => {
    const { name, email, subject, description } = req.body || {};

    if (!name || !email || !subject || !description) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, email, subject, description) are required.'
      });
    }

    try {
      const result = await sendInquiryEmail({ name, email, subject, description });
      if (!result.success) {
        // Return 503 if email service is not configured with app password yet, or 400 for bad input
        const statusCode = result.message.includes('GMAIL_APP_PASSWORD') ? 503 : 400;
        return res.status(statusCode).json(result);
      }

      return res.status(200).json({
        success: true,
        message: 'Inquiry transmitted successfully to invisibalsurface@gmail.com'
      });
    } catch (err: any) {
      console.error('[API /api/contact] Internal Error:', err);
      return res.status(500).json({
        success: false,
        message: 'An unexpected error occurred while sending your inquiry.'
      });
    }
  });

  // Notify Me / Release Alerts subscription API (Neon Postgres)
  app.post('/api/notify', async (req, res) => {
    const { email, topic, source } = req.body || {};

    try {
      const result = await saveNotification({ email, topic, source });
      return res.status(result.statusCode).json({
        success: result.success,
        alreadySubscribed: result.alreadySubscribed,
        message: result.message,
      });
    } catch (err: any) {
      console.error('[API /api/notify] Internal Error:', err);
      return res.status(500).json({
        success: false,
        message: 'Unable to save your email right now. Please try again later.',
      });
    }
  });

  // Sitemap & Robots handlers with strict content-type headers
  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.resolve(process.cwd(), 'public/robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.type('text/plain').sendFile(robotsPath);
    } else {
      res.type('text/plain').send('User-agent: *\nAllow: /\n\nSitemap: https://invisurf.com/sitemap.xml\n');
    }
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      res.type('application/xml').sendFile(sitemapPath);
    } else {
      res.status(404).end();
    }
  });

  const injectSsrHtml = (template: string, appHtml: string, headTags: string) => {
    const headMetaRegex = /<!--head-meta-start-->[\s\S]*?<!--head-meta-end-->/;
    let html = template;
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

  if (process.env.NODE_ENV !== 'production') {
    // Development mode with Vite custom SSR middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;

      // Pass asset requests and non-HTML extensions to Vite / static handlers
      if (url.startsWith('/api') || (url.includes('.') && !url.endsWith('.html'))) {
        return next();
      }

      try {
        const rawTemplate = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        const template = await vite.transformIndexHtml(url, rawTemplate);
        const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
        const { html: appHtml, head: headTags } = render(url);

        const html = injectSsrHtml(template, appHtml, headTags);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err: any) {
        vite.ssrFixStacktrace(err);
        console.error('SSR Dev Render Error:', err);

        // Fallback to client-only template on SSR runtime error
        try {
          const rawTemplate = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
          const template = await vite.transformIndexHtml(url, rawTemplate);
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
        } catch (fallbackErr) {
          next(err);
        }
      }
    });
  } else {
    // Production mode
    const clientDist = path.resolve(process.cwd(), 'dist/client');
    const fallbackDist = path.resolve(process.cwd(), 'dist');
    const staticDir = fs.existsSync(clientDist) ? clientDist : fallbackDist;

    app.use(express.static(staticDir, { index: false }));

    app.use('*', async (req, res) => {
      const url = req.originalUrl;
      if (url.startsWith('/api') || (url.includes('.') && !url.endsWith('.html'))) {
        return res.status(404).end();
      }

      const cleanPath = url.split('?')[0];

      // 1. Check if pre-rendered static HTML exists for this route
      const possibleHtmlFiles = [
        path.join(staticDir, cleanPath === '/' ? 'index.html' : `${cleanPath.slice(1)}/index.html`),
        path.join(staticDir, `${cleanPath.slice(1)}.html`),
      ];

      for (const filePath of possibleHtmlFiles) {
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          return res.sendFile(filePath);
        }
      }

      // 2. Dynamic SSR fallback
      try {
        const templatePath = path.join(staticDir, 'index.html');
        if (fs.existsSync(templatePath)) {
          const template = fs.readFileSync(templatePath, 'utf-8');
          const entryServerPath = path.resolve(process.cwd(), 'dist/server/entry-server.js');
          if (fs.existsSync(entryServerPath)) {
            const { pathToFileURL } = await import('url');
            const { render } = await import(pathToFileURL(entryServerPath).href);
            const { html: appHtml, head: headTags } = render(url);
            const html = injectSsrHtml(template, appHtml, headTags);
            return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
          }
          return res.sendFile(templatePath);
        }
      } catch (prodErr) {
        console.error('Production SSR Render Error:', prodErr);
      }

      res.status(404).send('Page not found');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} [NODE_ENV=${process.env.NODE_ENV || 'development'}]`);
  });
}

startServer();
