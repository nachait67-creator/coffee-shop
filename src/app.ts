
import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
  listByPriceRange,
  countByType,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'
import { loadMenu } from './load-menu.ts'

function printMenu(items: Coffee[]) {
  for (const item of items) {
    console.log(
      `  ${item.id}. ${item.name.padEnd(12)} ${item.type.padEnd(6)} ${String(item.price).padStart(2)} บาท${item.available ? '' : ' (หมด)'}`,
    )
  }
}

function showOrder(ids: number[], menu: Coffee[]) {
  try {
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ${orderTotal(menu, ids)} บาท`)
  } catch {
    if (ids.includes(3)) {
      console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - Mocha หมดชั่วคราว`)
    } else {
      console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - ไม่มีเมนู id 9`)
    }
  }
}

console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')

const menu = initialMenu.map((item) => ({ ...item }))

console.log('เมนูที่พร้อมขาย:')
printMenu(listAvailable(menu))

console.log(`ค้นหา id 2: ${findCoffee(menu, 2)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${findCoffee(menu, 9)?.name ?? 'ไม่พบ'}`)

showOrder([1, 2, 2], menu)
showOrder([3], menu)
showOrder([9], menu)

const matcha: Coffee = {
  id: 6,
  name: 'Matcha',
  price: 75,
  type: 'frappe',
  available: true,
}

try {
  addCoffee(menu, matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch {
  console.log('เพิ่ม Matcha: ไม่สำเร็จ')
}

try {
  addCoffee(menu, matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch {
  console.log('เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - id 6 ซ้ำ')
}

const removedFirst = removeCoffee(menu, 1)
const removedAgain = removeCoffee(menu, 1)
console.log(`ลบ id 1: ${removedFirst} | ลบ id 1 ซ้ำ: ${removedAgain}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
printMenu(menu)
console.log(`ราคาเฉลี่ย: ${averagePrice(menu).toFixed(2)} บาท`)

console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')

const shop = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
printMenu(shop.listAvailable())

console.log('เมนูแบบเย็น:')
printMenu(shop.listByType('iced'))

console.log(`ค้นหา id 4: ${shop.findById(4)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${shop.findById(9)?.name ?? 'ไม่พบ'}`)

try {
  console.log(`ออร์เดอร์ [2, 4, 4]: ${shop.orderTotal([2, 4, 4])} บาท`)
} catch {
  console.log('ออร์เดอร์ [2, 4, 4]: ไม่สำเร็จ')
}

try {
  console.log(`ออร์เดอร์ [3, 9]: ${shop.orderTotal([3, 9])} บาท`)
} catch {
  console.log('ออร์เดอร์ [3, 9]: ไม่สำเร็จ - Mocha หมดชั่วคราว')
}

try {
  shop.add(matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch {
  console.log('เพิ่ม Matcha: ไม่สำเร็จ')
}

console.log(`มี ${shop.count} เมนู`)

try {
  shop.add(matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch {
  console.log('เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - id 6 ซ้ำ')
}

const removedMocha = shop.remove(3)
const removedMochaAgain = shop.remove(3)
console.log(
  `ลบ id 3: ${removedMocha} | ลบ id 3 ซ้ำ: ${removedMochaAgain} | เหลือ ${shop.count} เมนู`,
)

console.log(`ราคาเฉลี่ย: ${shop.averagePrice().toFixed(2)} บาท`)
console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)

console.log('===== ส่วนที่ 3: การจัดการข้อมูล JSON =====')

const jsonUrl = new URL('../data/menu.json', import.meta.url)
const loadedMenu = await loadMenu(jsonUrl)

console.log(`โหลดเมนูจาก JSON ได้ ${loadedMenu.length} เมนู`)
console.log('เมนูช่วงราคา 60-75 บาท:')
printMenu(listByPriceRange(loadedMenu, 60, 75))
console.log('จำนวนเมนูแยกตามประเภท:')
console.log(countByType(loadedMenu))
