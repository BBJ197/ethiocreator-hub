import 'dotenv/config'
import pg from 'pg'

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 3000 })
export async function withTransaction(fn) {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in the root .env')
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const value = await fn(client)
    await client.query('COMMIT')
    return value
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
  }
}
