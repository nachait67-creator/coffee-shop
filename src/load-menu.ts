import { readFile } from 'node:fs/promises'
import type { Coffee } from './coffee.ts'

export function isCoffee(value: unknown): value is Coffee {
  if (typeof value !== 'object' || value === null) return false

  return (
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'price' in value &&
    typeof value.price === 'number' &&
    'type' in value &&
    (value.type === 'hot' || value.type === 'iced' || value.type === 'frappe') &&
    'available' in value &&
    typeof value.available === 'boolean'
  )
}

export async function loadMenu(path: string | URL): Promise<Coffee[]> {
  const text = await readFile(path, 'utf8')
  const data: unknown = JSON.parse(text)

  if (!Array.isArray(data)) {
    throw new Error('ข้อมูลเมนูในไฟล์ JSON ต้องเป็นตัวแปรชุด (Array)')
  }

  const validItems: Coffee[] = []
  for (const item of data) {
    if (isCoffee(item)) {
      validItems.push(item)
    } else {
      console.warn('คำเตือน: พบรายการเมนูที่ไม่ถูกต้องตามรูปแบบ ->', item)
    }
  }

  return validItems
}