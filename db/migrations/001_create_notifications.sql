-- 001_create_notifications.sql
-- Stores email subscriptions for Notify Me and Release Alerts

CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT '/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (email, topic)
);

CREATE INDEX IF NOT EXISTS idx_notifications_topic
  ON notifications (topic);

CREATE INDEX IF NOT EXISTS idx_notifications_created_at
  ON notifications (created_at DESC);
