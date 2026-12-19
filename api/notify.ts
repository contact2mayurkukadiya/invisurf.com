import { neon } from '@neondatabase/serverless';

const ALLOWED_TOPICS = new Set(['mac_launch', 'full_version', 'release_alerts']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ORIGINS = new Set([
  'https://invisurf.com',
  'https://www.invisurf.com',
]);

let schemaInitialized = false;

export default async function handler(req: any, res: any) {
  const origin = req.headers?.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      message: 'Method not allowed.',
    });
  }

  const body = typeof req.body === 'string' ? safeJsonParse(req.body) : req.body || {};
  const email = String(body.email || '').trim().toLowerCase();
  const topic = String(body.topic || '').trim().toLowerCase();
  const source = String(body.source || '/').trim().slice(0, 120) || '/';

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (!ALLOWED_TOPICS.has(topic)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid notification topic.',
    });
  }

  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!databaseUrl) {
    return res.status(503).json({
      success: false,
      message: 'Notification service is not configured yet (missing DATABASE_URL).',
    });
  }

  try {
    const sql = neon(databaseUrl);

    if (!schemaInitialized) {
      await sql`
        CREATE TABLE IF NOT EXISTS notifications (
          id SERIAL PRIMARY KEY,
          email TEXT NOT NULL,
          topic TEXT NOT NULL,
          source TEXT NOT NULL DEFAULT '/',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (email, topic)
        )
      `;
      schemaInitialized = true;
    }

    const inserted = await sql`
      INSERT INTO notifications (email, topic, source)
      VALUES (${email}, ${topic}, ${source})
      ON CONFLICT (email, topic) DO NOTHING
      RETURNING id
    `;

    if (inserted.length === 0) {
      return res.status(200).json({
        success: true,
        alreadySubscribed: true,
        message: 'You are already subscribed for this notification.',
      });
    }

    return res.status(200).json({
      success: true,
      alreadySubscribed: false,
      message: 'You are on the list! We will notify you as soon as there is an update.',
    });
  } catch (err) {
    console.error('[API /api/notify] Database Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to save your email right now. Please try again later.',
    });
  }
}

function safeJsonParse(raw: string): Record<string, unknown> {
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
