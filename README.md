# Information System

Monorepo สำหรับระบบนี้ประกอบด้วย:

- Frontend: React + TypeScript + Vite ใน `apps/web`
- Backend: Express + TypeScript + Drizzle ORM ใน `apps/api`
- Database: PostgreSQL 17 ผ่าน Docker Compose

## สิ่งที่ต้องติดตั้ง

- Node.js 20.19 หรือ 22.12 หรือใหม่กว่า
- npm 10 หรือใหม่กว่า
- Docker Desktop หรือ Docker Engine พร้อม Docker Compose
- Git

ตรวจเวอร์ชัน:

```powershell
node --version
npm --version
docker --version
docker compose version
```

## ติดตั้งบนเครื่องใหม่

1. Clone repository แล้วเข้าโฟลเดอร์โปรเจกต์:

```powershell
git clone <repository-url>
cd information_system
```

2. สร้างไฟล์ environment จากตัวอย่าง:

```powershell
Copy-Item .env.example .env
```

Linux หรือ macOS:

```bash
cp .env.example .env
```

สำหรับเครื่องพัฒนา ค่าเริ่มต้นใน `.env.example` ใช้งานได้ทันที แนะนำให้เปลี่ยน `POSTGRES_PASSWORD` และ secret ก่อนใช้งานร่วมกัน

ค่าหลักของ `.env`:

```env
POSTGRES_DB=app_dev
POSTGRES_USER=app_user
POSTGRES_PASSWORD=change_me
POSTGRES_PORT=7898
DATABASE_URL=postgresql://app_user:change_me@localhost:7898/app_dev
API_PORT=4000
CORS_ORIGIN=http://localhost:5173
VITE_API_URL=http://localhost:4000
```

ห้าม commit `.env` ต้องเก็บเฉพาะ `.env.example`

3. ติดตั้ง dependencies สำหรับ Frontend และ Backend:

```powershell
cd apps/api
npm ci

cd ../web
npm ci

cd ../..
```

ถ้ายังไม่มี `package-lock.json` ให้ใช้ `npm install`แทน `npm ci`

## เริ่มฐานข้อมูล

```powershell
docker compose up -d db
docker compose ps
```

Container จะเปิด PostgreSQL ที่พอร์ต `POSTGRES_PORT` จาก `.env` ค่าเริ่มต้นคือ `7898`

## สร้าง schema ในฐานข้อมูล

รันคำสั่งจากโฟลเดอร์ API:

```powershell
cd apps/api
npm run db:push
```

คำสั่งนี้ใช้ `DATABASE_URL` ใน `.env` ที่ root และจะสร้างตารางจาก `src/db/schema.ts`

## รัน Backend

เปิด terminal ใหม่ที่ root แล้วรัน:

```powershell
cd apps/api
npm run dev
```

API เริ่มที่:

- `http://localhost:4000`
- Health check: `http://localhost:4000/health`

หากต้องการทดสอบ:

```powershell
curl http://localhost:4000/health
```

## รัน Frontend

เปิด terminal อีกอันที่ root แล้วรัน:

```powershell
cd apps/web
npm run dev
```

Frontend จะเริ่มที่:

- `http://localhost:5173`

Vite อ่าน environment variables จากไฟล์ `.env` ที่ root และตัวแปรที่ต้องเปิดให้ browser เรียกใช้ต้องขึ้นต้นด้วย `VITE_`

## Build และรันแบบ production

Build Backend:

```powershell
cd apps/api
npm run build
npm start
```

Build Frontend:

```powershell
cd apps/web
npm run build
npm run preview
```

ไฟล์ Build อยู่ที่ `apps/api/dist` และ `apps/web/dist`

## คำสั่ง Database ที่ใช้บ่อย

รันทั้งหมดจาก `apps/api`:

```powershell
npm run db:push
npm run db:generate
npm run db:migrate
npm run db:studio
```

ใช้ `db:push` สำหรับพัฒนา รหัส migration ที่สร้างจาก `db:generate` จะเก็บไว้ในโฟลเดอร์ `drizzle`

## ความปลอดภัยของ environment variables

- Secret ฝั่ง Backend เช่น database password, JWT secret และ private API key ให้เก็บใน `.env` ไม่ใส่ในโค้ด
- ตัวแปร `VITE_*` จะถูกฝังในไฟล์ JavaScript ของ browser จึงห้ามเก็บ secret
- เปลี่ยน `POSTGRES_PASSWORD` ใน `.env` และต้องใช้ password เดียวกันใน `DATABASE_URL`
- `.env` ถูก ignore โดย Git อยู่แล้ว