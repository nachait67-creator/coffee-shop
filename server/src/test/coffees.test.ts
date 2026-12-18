import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

describe('Coffee API', () => {
  it('GET /api/coffees should return all coffees', async () => {
    const res = await app.request('/api/coffees')

    expect(res.status).toBe(200)

    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThanOrEqual(3)
  })

  it('POST /api/coffees should create a coffee', async () => {
    const res = await app.request('/api/coffees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Green Tea',
        price: 45,
        type: 'iced',
      }),
    })

    expect(res.status).toBe(201)

    const coffee = await res.json()
    expect(coffee.name).toBe('Green Tea')

    const getRes = await app.request(`/api/coffees/${coffee.id}`)
    expect(getRes.status).toBe(200)
  })

  it('POST /api/coffees should reject invalid data', async () => {
    const res = await app.request('/api/coffees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '',
        price: 'invalid',
      }),
    })

    expect(res.status).toBe(400)
  })
})