# สร้างเว็บเนื้อหาและสไลด์ วิชาการเขียนโปรแกรมคอมพิวเตอร์ (Python) — หน่วยที่ 5

สร้างเว็บไซต์สำหรับสื่อการเรียนการสอนวิชา **การเขียนโปรแกรมคอมพิวเตอร์ (Python)** รหัสวิชา 21900-1001 ระดับ ปวช.  
ในครั้งนี้ทำเฉพาะ **หน่วยที่ 5: ฟังก์ชันและโมดูล** แบ่งเป็น 2 พาร์ท (สอน 2 วัน) พร้อม deploy ขึ้น GitHub Pages

## User Review Required

> [!IMPORTANT]
> **เนื้อหาหน่วยที่ 5 แบ่ง 2 พาร์ท ดังนี้:**
> 
> **Part 1 (วันที่ 1) — ฟังก์ชัน (Functions)** ~18 สไลด์
> - สไลด์เปิด: หน้าปก หน่วยที่ 5 Part 1
> - จุดประสงค์การเรียนรู้
> - ฟังก์ชันคืออะไร? ทำไมต้องใช้ฟังก์ชัน?
> - การสร้างฟังก์ชันด้วย `def`
> - การเรียกใช้ฟังก์ชัน
> - พารามิเตอร์และอาร์กิวเมนต์
> - ค่าเริ่มต้นของพารามิเตอร์ (Default Parameters)
> - Keyword Arguments & Arbitrary Arguments (*args, **kwargs)
> - การคืนค่าด้วย `return`
> - การคืนค่าหลายค่า (Return Multiple Values)
> - ขอบเขตของตัวแปร (Variable Scope) — Local vs Global
> - ฟังก์ชันซ้อน (Nested Functions)
> - Lambda Function
> - ฟังก์ชัน Built-in ที่สำคัญ (len, range, type, int, str, input, print)
> - Recursion (ฟังก์ชันเรียกตัวเอง) — เบื้องต้น
> - Best Practices การตั้งชื่อและเขียนฟังก์ชัน
> - สรุปบทเรียน Part 1
>
> **Part 2 (วันที่ 2) — โมดูล (Modules)** ~16 สไลด์
> - สไลด์เปิด: หน้าปก หน่วยที่ 5 Part 2
> - จุดประสงค์การเรียนรู้
> - โมดูลคืออะไร? ทำไมต้องใช้โมดูล?
> - การ import โมดูล (import / from...import)
> - การใช้ alias (as)
> - โมดูลมาตรฐาน: `math`
> - โมดูลมาตรฐาน: `random`
> - โมดูลมาตรฐาน: `datetime`
> - โมดูลมาตรฐาน: `os` และ `sys` (เบื้องต้น)
> - การสร้างโมดูลเอง (Custom Module)
> - `if __name__ == "__main__":`
> - แพ็กเกจ (Package) คืออะไร? โครงสร้างโฟลเดอร์
> - pip — การติดตั้งแพ็กเกจภายนอก
> - ตัวอย่าง: ใช้งาน requests, colorama
> - สรุปบทเรียน Part 2

> [!WARNING]
> ระบบ URL จะใช้ `unit.html?unit=5-1` สำหรับ Part 1 และ `unit.html?unit=5-2` สำหรับ Part 2  
> ต่างจากโปรเจกต์ TypeScript ที่ใช้ `?unit=5` เพราะต้องรองรับการแบ่ง Part

## Proposed Changes

โครงสร้างไฟล์ทั้งหมดใน `09-python/`:

```
09-python/
├── index.html          # หน้าแรก — แสดง 9 หน่วยการเรียนรู้ (ทำแค่ Unit 5 ใช้ได้)
├── unit.html           # หน้าแสดงสไลด์/อ่านบทเรียน
├── css/
│   └── style.css       # Design System ทั้งหมด (Python theme: เขียว/เหลือง)
├── js/
│   ├── app.js          # App Core Logic
│   ├── slides.js       # Slide Engine
│   └── units/
│       ├── unit5-1.js  # ข้อมูลสไลด์ Unit 5 Part 1 (ฟังก์ชัน)
│       └── unit5-2.js  # ข้อมูลสไลด์ Unit 5 Part 2 (โมดูล)
├── .gitignore
└── README.md
```

---

### CSS Design System

#### [NEW] [style.css](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/css/style.css)

- ใช้รูปแบบเดียวกับโปรเจกต์ TypeScript แต่เปลี่ยน **theme สี** เป็น Python-inspired:
  - สีหลัก: `#3776AB` (Python Blue), `#FFD43B` (Python Yellow)
  - สีเสริม: `#306998` (Dark Blue), `#4B8BBE` (Light Blue), `#00B894` (Green)
  - Gradient: น้ำเงิน → เหลืองทอง
- รองรับ: Landing page, Slide mode, Reading mode, Workshop mode
- Responsive, Dark theme, Glassmorphism, Animations

---

### Landing Page

#### [NEW] [index.html](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/index.html)

- Hero section: ชื่อวิชา, รหัสวิชา 21900-1001, ปวช.
- แสดงการ์ดทั้ง 9 หน่วย (หน่วยอื่นขึ้นว่า "เร็วๆ นี้")
- **หน่วยที่ 5 แสดง 2 การ์ด**: Part 1 (ฟังก์ชัน) และ Part 2 (โมดูล)

---

### Unit Viewer

#### [NEW] [unit.html](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/unit.html)

- Top bar + Progress bar
- Sidebar สำหรับเลือกหน่วย
- 3 โหมด: สไลด์ / อ่านบทเรียน / Workshop
- รับ parameter `?unit=5-1` หรือ `?unit=5-2`
- Prism.js สำหรับ syntax highlight Python

---

### App Logic

#### [NEW] [app.js](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/js/app.js)

- จัดการ URL routing, mode toggle (slide/reading/workshop)
- โหลดข้อมูลตาม unit parameter
- รองรับ unit ID แบบ `5-1`, `5-2` (แบ่ง Part)
- Sidebar navigation

#### [NEW] [slides.js](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/js/slides.js)

- Slide rendering engine (เหมือนโปรเจกต์ TypeScript)
- รองรับ slide types: title, content, code, split
- Keyboard/Touch navigation, Fullscreen, Copy code
- Generate reading mode content

---

### Unit 5 Data Files

#### [NEW] [unit5-1.js](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/js/units/unit5-1.js)

**Part 1: ฟังก์ชัน (Functions)** — ประมาณ 18 สไลด์
- ทุกตัวอย่างเป็นภาษา Python
- เหมาะกับระดับ ปวช. (อธิบายง่าย ชัดเจน)

#### [NEW] [unit5-2.js](file:///c:/Users/p/Documents/TCT3/การสอน/การเขียนโปรแกรมคอมพิวเตอร์-ปวช/09-python/js/units/unit5-2.js)

**Part 2: โมดูล (Modules)** — ประมาณ 16 สไลด์
- ทุกตัวอย่างเป็นภาษา Python
- เหมาะกับระดับ ปวช.

---

### Project Files

#### [NEW] .gitignore
#### [NEW] README.md

---

## Verification Plan

### Manual Verification
- เปิดไฟล์ `index.html` ในเบราว์เซอร์ผ่าน Live Server
- ตรวจสอบ: หน้าแรกแสดงการ์ดถูกต้อง
- ตรวจสอบ: คลิกเข้า Unit 5 Part 1 และ Part 2 ได้
- ตรวจสอบ: สไลด์เลื่อนได้ทั้ง keyboard และ click
- ตรวจสอบ: สลับโหมด slide ↔ reading ได้
- ตรวจสอบ: Sidebar navigation ทำงานถูกต้อง
- ตรวจสอบ: Code block มี syntax highlighting และ copy ได้
- ตรวจสอบ: Responsive บนมือถือ
