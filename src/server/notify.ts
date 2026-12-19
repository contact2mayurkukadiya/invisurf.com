import { neon } from '@neondatabase/serverless';

export const ALLOWED_TOPICS = ['mac_launch', 'full_version', 'release_alerts'] as const;
export type NotificationTopic = (typeof ALLOWED_TOPICS)[number];

export interface NotifyRequest {
  email: string;
  topic: string;
  source?: string;
}

export interface NotifyResult {
  success: boolean;
  alreadySubscribed?: boolean;
  message: string;
  statusCode: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let schemaInitialized = false;

export async function saveNotification(input: NotifyRequest): Promise<NotifyResult> {
  const email = (input.email || '').trim().toLowerCase();
  const topic = (input.topic || '').trim().toLowerCase();
  const source = (input.source || '/').trim().slice(0, 120) || '/';

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: 'Please enter a valid email address.',
      statusCode: 400,
    };
  }

  if (!ALLOWED_TOPICS.includes(topic as NotificationTopic)) {
    return {
      success: false,
      message: 'Invalid notification topic.',
      statusCode: 400,
    };
  }

  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!databaseUrl) {
    return {
      success: false,
      message: 'Notification service is not configured yet (missing DATABASE_URL).',
      statusCode: 503,
    };
  }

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
    return {
      success: true,
      alreadySubscribed: true,
      message: 'You are already subscribed for this notification.',
      statusCode: 200,
    };
  }

  return {
    success: true,
    alreadySubscribed: false,
    message: 'You are on the list! We will notify you as soon as there is an update.',
    statusCode: 200,
  };
}
