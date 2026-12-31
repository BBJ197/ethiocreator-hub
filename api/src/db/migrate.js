import { readdir, readFile } from 'node:fs/promises'
import { pool, withTransaction } from './index.js'

const folder = new URL('../../../db/migrations/', import.meta.url)
const files = (await readdir(folder)).filter(name => /^\d{3}_[a-z_]+\.sql$/.test(name)).sort()
try {
  if (!files.length) console.log('No SQL migrations yet.')
  else await withTransaction(async client => {
    await client.query('SELECT pg_advisory_xact_lock(301965)')
    await client.query('CREATE TABLE IF NOT EXISTS hub_migrations (name text PRIMARY KEY, applied_at timestamptz DEFAULT now())')
    for (const file of files) {
      const seen = await client.query('SELECT 1 FROM hub_migrations WHERE name=$1', [file])
      if (seen.rowCount) continue
      const sql = await readFile(new URL(file, folder), 'utf8')
      if (!sql.trim()) throw new Error('Empty migration: ' + file)
      await client.query(sql)
      await client.query('INSERT INTO hub_migrations(name) VALUES ($1)', [file])
    }
  })
} finally {
  await pool.end()
}
