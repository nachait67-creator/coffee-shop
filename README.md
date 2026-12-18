# Coffee Shop

โปรเจกต์จัดการเมนูกาแฟด้วย TypeScript
สำหรับแบบปฏิบัติการท้ายบทที่ 2

## Features
- แสดงรายการเมนูที่พร้อมขาย
- ค้นหาเมนูด้วย ID
- คำนวณราคารวมของออร์เดอร์
- เพิ่มและลบเมนูกาแฟ
- คำนวณราคาเฉลี่ย
- จัดการเมนูผ่านคลาส CoffeeMenu
- โหลดข้อมูลจากไฟล์ JSON
- ค้นหาเมนูตามช่วงราคาและนับจำนวนตามประเภท

## Technologies
- TypeScript
- Node.js

## Installation
npm install

## Run
npm start

## Type Check
npm run typecheck

## Project Structure
- src/ - TypeScript source files
- data/ - JSON menu data
- screenshots/ - Assignment screenshots
- package.json - Project configuration
## Validation
- Run npm run typecheck to check TypeScript types.
- Run npm start to execute the application.

## Lab 04: Coffee API

### Requirements
- Node.js
- npm

### Installation

เข้าไปที่โฟลเดอร์ server

```bash
cd server
npm install
```

### Run Server

```bash
npm run dev
```

Server URL: http://localhost:8081

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/coffees | Get all coffees |
| GET | /api/coffees/:id | Get coffee by ID |
| POST | /api/coffees | Create coffee |
| PATCH | /api/coffees/:id | Update coffee |
| DELETE | /api/coffees/:id | Delete coffee |

### Type Checking

```bash
npm run typecheck
```

### Run Tests

```bash
npm test
```

### Screenshots

- screenshots/lab04-post-201.png
- screenshots/lab04-get-404.png
- screenshots/lab04-test.png
