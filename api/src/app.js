import express from 'express'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import { pool } from './db/index.js'
import identity from './modules/identity/index.js'
import admin from './modules/admin/index.js'
import challenges from './modules/challenges/index.js'
import deals from './modules/deals/index.js'
import gifts from './modules/gifts/index.js'
import notifications from './modules/notifications/index.js'

const app = express()
app.disable('x-powered-by')
// Register any raw-body webhook verification before JSON parsing.
app.use(express.json({limit:'64kb'}))
app.get('/api/v1/health', async (req,res) => {
  let database = 'not configured'
  if (process.env.DATABASE_URL) {
    try { await pool.query('SELECT 1'); database = 'connected' }
    catch { database = 'unavailable' }
  }
  res.status(database === 'unavailable' ? 503 : 200).json({data:{api:'online', database}})
})
app.use('/api/v1', identity, admin, challenges, deals, gifts, notifications)
app.use('/api', (req,res) => res.status(404).json({error:{code:'NOT_FOUND'}}))
const dist = fileURLToPath(new URL('../../web/dist/', import.meta.url))
if (existsSync(dist + 'index.html')) {
  app.use(express.static(dist))
  app.get('/{*path}', (req,res) => res.sendFile(dist + 'index.html'))
}
app.use((err,req,res,next) => {
  const code = err.status === 400 ? 'INVALID_REQUEST' : 'SERVER_ERROR'
  res.status(err.status === 400 ? 400 : 500).json({error:{code}})
})
export default app
