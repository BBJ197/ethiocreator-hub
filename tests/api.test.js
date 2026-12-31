import request from 'supertest'
import app from '../api/src/app.js'
import {requireAuth, requireRole} from '../api/src/shared/access.js'
import {jest} from '@jest/globals'

test('API starts without database credentials', async () => {
  const original = process.env.DATABASE_URL
  delete process.env.DATABASE_URL
  try {
    const res = await request(app).get('/api/v1/health').expect(200)
    expect(res.body.data).toEqual({api:'online',database:'not configured'})
  } finally { if(original) process.env.DATABASE_URL = original }
})
test('unknown API route gives a structured error', async () => {
  const res = await request(app).get('/api/v1/unknown').expect(404)
  expect(res.body.error.code).toBe('NOT_FOUND')
})
test('anonymous and wrong-role requests are blocked', () => {
  const res = {status:jest.fn().mockReturnThis(),json:jest.fn()}
  const next = jest.fn()
  requireAuth({},res,next)
  expect(res.status).toHaveBeenCalledWith(401)
  requireRole('admin')({user:{id:'f1',role:'fan'}},res,next)
  expect(res.status).toHaveBeenCalledWith(403)
  expect(next).not.toHaveBeenCalled()
})
