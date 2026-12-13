import type { Coffee, CoffeeType } from './coffee.ts'

// 1. คืนเฉพาะเมนูที่พร้อมขาย
export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((item) => item.available)
}

// 2. ค้นหาเมนูจาก id
export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((item) => item.id === id)
}

// 3. รวมราคาตามรายการ id ที่สั่ง (ถ้าไม่มีในเมนูหรือไม่พร้อมขาย ให้ throw Error)
export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const item = findCoffee(menu, id)
    if (!item) {
      throw new Error(`ไม่พบเมนูรหัส ${id}`)
    }
    if (!item.available) {
      throw new Error(`เมนู "${item.name}" (รหัส ${id}) ไม่พร้อมขายในขณะนี้`)
    }
    total += item.price
  }
  return total
}

// 4. เพิ่มเมนูด้วย push ถ้า id ซ้ำให้ throw Error
export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findCoffee(menu, coffee.id)) {
    throw new Error(`รหัสเมนู ${coffee.id} มีอยู่ในระบบแล้ว`)
  }
  menu.push(coffee)
}

// 5. ลบเมนูด้วย findIndex และ splice
export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((item) => item.id === id)
  if (index === -1) return false
  menu.splice(index, 1)
  return true
}

// 6. คืนราคาเฉลี่ย (ถ้าตัวแปรชุดว่างให้คืน 0)
export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) return 0
  const sum = menu.reduce((acc, item) => acc + item.price, 0)
  return sum / menu.length
}

// ข้อ 2.1: คืนเมนูที่อยู่ในช่วงราคา min ถึง max (รวมขอบ)
export function listByPriceRange(menu: Coffee[], min: number, max: number): Coffee[] {
  return menu.filter((item) => item.price >= min && item.price <= max)
}

// ข้อ 2.2: นับจำนวนเมนูแยกตามประเภท
export function countByType(menu: Coffee[]): Record<CoffeeType, number> {
  const counts: Record<CoffeeType, number> = {
    hot: 0,
    iced: 0,
    frappe: 0,
  }
  for (const item of menu) {
    counts[item.type]++
  }
  return counts
}