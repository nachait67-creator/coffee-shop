import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 70, type: 'iced', available: true },
  { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
  { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
  { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
]

let nextId = 6

function isCoffeeType(type: unknown): type is CoffeeType {
  return type === 'hot' || type === 'iced' || type === 'frappe'
}

export const app = new Hono()

// ทดสอบ API
app.get('/api/hello', (c) => c.json({ message: 'Hello Coffee API!' }))

// GET: อ่านเมนูกาแฟทั้งหมด
app.get('/api/coffees', (c) => c.json(initialMenu))

// GET: อ่านเมนูกาแฟตาม ID
app.get('/api/coffees/:id', (c) => {
  const id = Number(c.req.param('id'))
  const coffee = initialMenu.find((item) => item.id === id)

  if (!coffee) {
    return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
  }

  return c.json(coffee, 200)
})

// POST: เพิ่มเมนูกาแฟ
app.post('/api/coffees', async (c) => {
  const body = await c.req.json<Partial<Coffee>>()

  if (
    typeof body.name !== 'string' ||
    body.name.trim() === '' ||
    typeof body.price !== 'number' ||
    !isCoffeeType(body.type)
  ) {
    return c.json(
      { error: 'กรุณาส่ง name, price และ type ให้ถูกต้อง' },
      400
    )
  }

  if (body.available !== undefined && typeof body.available !== 'boolean') {
    return c.json({ error: 'available ต้องเป็น true หรือ false' }, 400)
  }

  const coffee: Coffee = {
    id: nextId++,
    name: body.name.trim(),
    price: body.price,
    type: body.type,
    available: body.available ?? true,
  }

  initialMenu.push(coffee)

  return c.json(coffee, 201)
})

// PATCH: แก้ไขข้อมูลเมนูกาแฟ
app.patch('/api/coffees/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const coffee = initialMenu.find((item) => item.id === id)

  if (!coffee) {
    return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
  }

  const body = await c.req.json<Partial<Coffee>>()

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim() === '') {
      return c.json({ error: 'name ต้องไม่เป็นค่าว่าง' }, 400)
    }
  }

  if (body.price !== undefined && typeof body.price !== 'number') {
    return c.json({ error: 'price ต้องเป็นตัวเลข' }, 400)
  }

  if (body.type !== undefined && !isCoffeeType(body.type)) {
    return c.json({ error: 'type ไม่ถูกต้อง' }, 400)
  }

  if (body.available !== undefined && typeof body.available !== 'boolean') {
    return c.json({ error: 'available ต้องเป็น true หรือ false' }, 400)
  }

  if (body.name !== undefined) coffee.name = body.name.trim()
  if (body.price !== undefined) coffee.price = body.price
  if (body.type !== undefined) coffee.type = body.type
  if (body.available !== undefined) coffee.available = body.available

  return c.json(coffee, 200)
})

// DELETE: ลบเมนูกาแฟ
app.delete('/api/coffees/:id', (c) => {
  const id = Number(c.req.param('id'))
  const index = initialMenu.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
  }

  initialMenu.splice(index, 1)

  return c.body(null, 204)
})

export type AppType = typeof app