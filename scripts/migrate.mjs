import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();
import fs from 'node:fs';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!databaseUrl) {
  console.log('[migrate] DATABASE_URL is not set — skipping migrations.');
  process.exit(0);
}

const migrationsDir = path.resolve(process.cwd(), 'db/migrations');
if (!fs.existsSync(migrationsDir)) {
  console.log('[migrate] No db/migrations directory found — nothing to run.');
  process.exit(0);
}

const files = fs
  .readdirSync(migrationsDir)
  .filter((f) => f.endsWith('.sql'))
  .sort();

if (files.length === 0) {
  console.log('[migrate] No .sql migration files found.');
  process.exit(0);
}

const sql = neon(databaseUrl);

async function run() {
  // Ensure migration tracking table exists
  await sql`
    CREATE TABLE IF NOT EXISTS _schema_migrations (
      filename TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  const appliedRows = await sql`SELECT filename FROM _schema_migrations`;
  const applied = new Set(appliedRows.map((row) => row.filename));

  let appliedCount = 0;

  for (const file of files) {
    if (applied.has(file)) {
      console.log(`[migrate] Skipping already applied: ${file}`);
      continue;
    }

    const fullPath = path.join(migrationsDir, file);
    const contents = fs.readFileSync(fullPath, 'utf-8');

    // Split on semicolons while ignoring empty/comment-only statements
    const statements = contents
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.split('\n').every((line) => line.trim() === '' || line.trim().startsWith('--')));

    console.log(`[migrate] Applying ${file} (${statements.length} statement(s))...`);

    for (const stmt of statements) {
      await sql.query(stmt);
    }

    await sql`
      INSERT INTO _schema_migrations (filename)
      VALUES (${file})
      ON CONFLICT (filename) DO NOTHING
    `;

    console.log(`[migrate] Applied ${file}`);
    appliedCount += 1;
  }

  console.log(`[migrate] Done. ${appliedCount} new migration(s) applied.`);
}

run().catch((err) => {
  console.error('[migrate] Migration failed:', err);
  process.exit(1);
});
