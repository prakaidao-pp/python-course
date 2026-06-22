/**
 * หน่วยที่ 5: ฟังก์ชันและโมดูล (Part 2 — โมดูล)
 * วิชาการเขียนโปรแกรมคอมพิวเตอร์ (Python) รหัสวิชา 21900-1001
 */
const unit5_2Data = [
  {
    type: 'title',
    icon: '📦',
    title: 'หน่วยที่ 5 (Part 2)<br><span class="gradient-text">โมดูล (Modules)</span>',
    subtitle: 'เรียนรู้การจัดการแบ่งโค้ดเป็นไฟล์ย่อย การเรียกใช้โมดูลมาตรฐาน (math, random, datetime) และการใช้งานแพ็กเกจผ่าน pip — สำหรับระดับ ปวช.'
  },
  {
    type: 'content',
    title: '📋 จุดประสงค์การเรียนรู้',
    icon: '🎯',
    content: `
      <p>เมื่อเรียนจบหน่วยการเรียนรู้นี้แล้ว นักเรียนจะสามารถ:</p>
      <div class="steps" style="margin-top: var(--space-md);">
        <div class="step">
          <div class="step-num">1</div>
          <div class="step-body">
            <strong>อธิบายความหมายของโมดูลได้</strong>
            <p>บอกเหตุผลและประโยชน์ในการแบ่งซอร์สโค้ดออกเป็นหลายๆ ไฟล์ (Module)</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div class="step-body">
            <strong>ใช้งานโมดูลมาตรฐานใน Python ได้</strong>
            <p>เรียกใช้ฟังก์ชันจากโมดูล <code>math</code>, <code>random</code>, <code>datetime</code> ได้ถูกต้อง</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div class="step-body">
            <strong>สร้างและนำเข้าโมดูลของตัวเองได้</strong>
            <p>เขียนไฟล์โค้ดแยกและเรียกใช้ข้ามไฟล์ด้วยคำสั่ง <code>import</code> และคำสั่ง <code>from...import</code></p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">4</div>
          <div class="step-body">
            <strong>ใช้ pip ติดตั้งแพ็กเกจภายนอกได้</strong>
            <p>เข้าใจแนวคิดการใช้งานแพ็กเกจและใช้คำสั่ง pip จัดการไลบรารีเสริมเบื้องต้น</p>
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'split',
    title: 'โมดูลคืออะไร?',
    left: `
      <p>ลองนึกภาพ <strong>"กล่องเครื่องมือช่าง"</strong> 🧰</p>
      <p>ถ้าเราเก็บอุปกรณ์ทุกชิ้น (ไขควง, ค้อน, คีม, สว่าน) ไว้ปนกันในลิ้นชักเดียว เวลาจะหาใช้จะยากมาก</p>
      <p style="margin-top: var(--space-md);">ในทางคอมพิวเตอร์ <strong>โมดูล (Module)</strong> ก็คือไฟล์โค้ดภาษา Python (มีนามสกุล <code>.py</code>) ที่เราเขียนแยกออกมาเพื่อรวบรวมฟังก์ชันและตัวแปรที่ทำงานประเภทเดียวกันให้อยู่ด้วยกันอย่างเป็นระเบียบครับ</p>
    `,
    right: `
      <div class="info-box info-box--tip">
        <div class="info-box__title">💡 ประโยชน์ของโมดูล</div>
        <div class="info-box__content" style="font-size: 0.9rem;">
          1. <strong>จัดระบบโค้ดง่ายขึ้น:</strong> ไม่ต้องเขียนโค้ดทั้งหมดลงในไฟล์เดียวจนยาวเหยียด<br>
          2. <strong>ลดการเขียนซ้ำข้ามโปรเจกต์:</strong> เอาไฟล์โมดูลนั้นไปใช้ต่อกับเว็บหรือแอปอื่นได้ทันที<br>
          3. <strong>แชร์โค้ดร่วมกัน:</strong> นักพัฒนาคนอื่นสามารถพัฒนาโมดูลและแชร์ให้เราโหลดไปใช้งานได้ (Libraries)
        </div>
      </div>
    `
  },
  {
    type: 'code',
    title: 'การนำเข้าโมดูล (import / from...import)',
    subtitle: 'คำสั่งเพื่อเปิดการใช้งานโมดูลไฟล์อื่นในโปรแกรมปัจจุบัน',
    code: '# วิธีที่ 1: import ทั้งโมดูล (ต้องเรียกใช้ผ่านชื่อโมดูล)
import math

print(math.pi)        # 3.141592653589793
print(math.sqrt(16))  # 4.0 (ฟังก์ชันถอดรากที่สอง)

# วิธีที่ 2: เลือกเฉพาะบางฟังก์ชันมานำเข้า (เรียกใช้ฟังก์ชันนั้นตรงๆ ได้เลย)
from math import sqrt, pi

print(pi)             # 3.141592653589793
print(sqrt(25))       # 5.0 (ไม่ต้องพิมพ์ math. นำหน้า)',
    lang: 'python',
    note: 'การใช้ <code>from...import</code> ช่วยให้โค้ดสั้นลง แต่ต้องระวังไม่ให้ชื่อฟังก์ชันที่นำเข้าชนกับชื่อตัวแปรที่เราสร้างขึ้นเองในโปรแกรมหลัก'
  },
  {
    type: 'code',
    title: 'การใช้ alias (นามแฝงด้วยคำสั่ง as)',
    subtitle: 'การเปลี่ยนชื่อโมดูลหรือฟังก์ชันให้กระชับขึ้นเพื่อลดเวลาในการพิมพ์',
    code: '# 1. เปลี่ยนชื่อโมดูลที่ยาวให้สั้นลง
import datetime as dt

current_time = dt.datetime.now()
print(f"เวลาปัจจุบัน: {current_time}")

# 2. เปลี่ยนชื่อฟังก์ชันที่มีการนำเข้าเฉพาะส่วน
from math import factorial as fact

# คล้ายการย่อคำว่า factorial ให้เหลือแค่ fact
print(fact(5)) # 120 (5!)',
    lang: 'python',
    note: 'การใช้คำว่า <code>as</code> มีประโยชน์อย่างยิ่งในการดึงไลบรารีขนาดใหญ่ เช่น <code>import pandas as pd</code> หรือ <code>import numpy as np</code> ซึ่งนิยมใช้ในงานวิทยาศาสตร์ข้อมูล'
  },
  {
    type: 'code',
    title: 'โมดูลมาตรฐาน: math (คณิตศาสตร์)',
    subtitle: 'รวบรวมฟังก์ชันและค่าคงที่ที่จำเป็นสำหรับการคำนวณทางคณิตศาสตร์ระดับสูง',
    code: 'import math

# 1. ปัดเศษขึ้น (ceil) และปัดเศษลง (floor)
print(math.ceil(4.2))   # 5
print(math.floor(4.8))  # 4

# 2. หาค่าสัมบูรณ์ (fabs)
print(math.fabs(-10))   # 10.0

# 3. หาตรีโกณมิติ (sin, cos, tan)
print(math.sin(math.radians(90))) # 1.0

# 4. การหาเลขยกกำลังและราก
print(math.pow(2, 3))   # 8.0 (2 ยกกำลัง 3)
print(math.sqrt(81))    # 9.0',
    lang: 'python',
    note: 'ฟังก์ชันทางคณิตศาสตร์จากโมดูล <code>math</code> จะคืนค่ากลับมาในรูปแบบตัวเลขชนิดทศนิยม (Float) เสมอ'
  },
  {
    type: 'code',
    title: 'โมดูลมาตรฐาน: random (สุ่มข้อมูล)',
    subtitle: 'มีบทบาทสำคัญมากในการเขียนโปรแกรมประเภทเกม การจำลอง หรือการสุ่มรางวัล',
    code: 'import random

# 1. random() สุ่มค่าทศนิยมระหว่าง 0.0 ถึง 1.0 (ไม่รวม 1.0)
print(random.random())

# 2. randint(a, b) สุ่มเลขจำนวนเต็มระหว่าง a ถึง b (รวมจุดสิ้นสุด)
dice = random.randint(1, 6)
print(f"ผลทอยลูกเต๋า: {dice}")

# 3. choice(sequence) สุ่มเลือกสมาชิก 1 ชิ้นจากลิสต์ที่กำหนด
box = ["ทองคำ", "เงิน", "ทองแดง", "เกลือ"]
gift = random.choice(box)
print(f"คุณสุ่มได้: {gift}")

# 4. shuffle(list) สลับตำแหน่งสมาชิกในลิสต์แบบสุ่ม (สับไพ่)
cards = ["A", "K", "Q", "J"]
random.shuffle(cards)
print(f"สับการ์ดเรียบร้อย: {cards}")',
    lang: 'python',
    note: 'สำหรับการประยุกต์สุ่มเกม เช่น ทายเลข, เป่ายิ้งฉุบ หรือบอสเกิด สั่งสุ่มไอเทม ดร็อปไอเทม จะใช้ฟังก์ชันจากโมดูล <code>random</code> เป็นหลัก'
  },
  {
    type: 'code',
    title: 'โมดูลมาตรฐาน: datetime (วันและเวลา)',
    subtitle: 'ฟังก์ชันช่วยจัดการดึงค่า วันที่ ปฏิทิน และการคำนวณช่วงเวลาต่างๆ',
    code: 'import datetime

# 1. ดึงวันที่และเวลาปัจจุบันของเครื่อง
now = datetime.datetime.now()
print("ปัจจุบัน:", now)

# 2. ดึงเฉพาะวันที่
today = datetime.date.today()
print("วันนี้คือวันที่:", today)
print(f"ปี: {today.year} | เดือน: {today.month} | วัน: {today.day}")

# 3. สร้างวันเกิดเฉพาะเจาะจง
birthday = datetime.datetime(2009, 10, 25)
print("วันเกิด:", birthday.strftime("%A %d %B %Y"))

# 4. คำนวณช่วงระยะห่างของเวลา (timedelta)
tomorrow = today + datetime.timedelta(days=1)
print("พรุ่งนี้คือ:", tomorrow)',
    lang: 'python',
    note: 'เมธอด <code>strftime()</code> ช่วยจัดรูปแบบหน้าตาการแสดงผลของวันที่ให้สวยงามตามรหัสคำสั่ง (เช่น %d คือวันที่, %B คือชื่อเดือนแบบเต็ม)'
  },
  {
    type: 'code',
    title: 'โมดูลมาตรฐาน: os และ sys',
    subtitle: 'ทำความคุ้นเคยกับการจัดการระบบปฏิบัติการและการโต้ตอบกับตัวแปลภาษา Python',
    code: 'import os
import sys

# 1. os — ทำงานร่วมกับระบบปฏิบัติการคอมพิวเตอร์
current_dir = os.getcwd() # ดึงโฟลเดอร์ทำงานปัจจุบัน
print(f"โฟลเดอร์ปัจจุบัน: {current_dir}")

# ตรวจสอบว่ามีไฟล์หรือโฟลเดอร์นั้นอยู่หรือไม่
print("มีโฟลเดอร์ js อยู่ไหม?:", os.path.exists("js"))

# 2. sys — การจัดการตัวแปลภาษา Python
print("เวอร์ชันของ Python ในระบบ:", sys.version)
print("ระบบปฏิบัติการที่ใช้อยู่:", sys.platform)',
    lang: 'python',
    note: 'โมดูล <code>os</code> มักใช้ในการตรวจสอบไฟล์นำเข้า ล้างหน้าจอคอนโซล หรือการสแกนหาไฟล์ในเครื่องเพื่อเปิดขึ้นมาประมวลผล'
  },
  {
    type: 'code',
    title: 'การสร้างโมดูลเอง (Custom Module)',
    subtitle: 'การเขียนฟังก์ชันรวมไว้ในไฟล์หนึ่ง แล้วเรียกใช้อีกไฟล์หนึ่งภายในโฟลเดอร์เดียวกัน',
    code: '# [สมมติเขียนไฟล์ชื่อ mymodule.py]
# -----------------------------
# def say_hi(name):
#     return f"ยินดีต้อนรับสู่ IT, {name}!"
# 
# developer = "นายสมหญิง ใจดี"
# -----------------------------

# [เขียนไฟล์หลักในระดับเดียวกัน เช่น main.py]
import mymodule

# เรียกใช้ฟังก์ชันจาก mymodule
message = mymodule.say_hi("สุรเดช")
print(message)

# เรียกใช้ตัวแปรจาก mymodule
print("ผู้เขียนโปรแกรมนี้:", mymodule.developer)',
    lang: 'python',
    note: 'การแยกเขียนโมดูลเองช่วยให้โค้ดของแอปพลิเคชันหลักไม่มีขนาดใหญ่เกินไป และสามารถแก้ไขหรือซ่อมบำรุงในจุดต่างๆ ได้ง่ายขึ้น'
  },
  {
    type: 'code',
    title: 'if __name__ == "__main__":',
    subtitle: 'เทคนิคการควบคุมการรันโค้ดเมื่อรันไฟล์นั้นตรงๆ หรือเมื่อถูกดึงไปใช้งานในฐานะโมดูล',
    code: '# [ในไฟล์ชื่อ helper.py]
def add(x, y):
    return x + y

# โค้ดส่วนนี้จะทำงานเฉพาะเวลากดรันไฟล์ helper.py ตรงๆ เท่านั้น
# หากไฟล์อื่น import helper.py เข้าไป โค้ดในบล็อกนี้จะไม่ทำงานเด็ดขาด
if __name__ == "__main__":
    print("ทดสอบรันคำสั่งภายใต้ไฟล์ helper.py:")
    test_result = add(10, 5)
    print(f"10 + 5 = {test_result}")',
    lang: 'python',
    note: 'นี่คือคลาสสิกแพทเทิร์นใน Python เพื่อแยกส่วนโค้ดที่ทำหน้าที่เป็น "ไลบรารี/ตัวช่วย" ออกจากโค้ดส่วนที่รันหลักการทำงาน'
  },
  {
    type: 'content',
    title: '📁 โครงสร้างแพ็กเกจ (Package)',
    icon: '📂',
    content: `
      <p><strong>แพ็กเกจ (Package)</strong> คือ โฟลเดอร์ที่รวบรวมโมดูลหลายๆ ตัวมารวมกลุ่มกันไว้ เช่น:</p>
      <pre><code>my_project/
├── main.py
└── shop_package/              # นี่คือโฟลเดอร์แพ็กเกจ
    ├── __init__.py           # ไฟล์เปล่าเพื่อประกาศว่าเป็น Package
    ├── billing.py            # โมดูลระบบบิลจ่ายเงิน
    └── inventory.py          # โมดูลระบบเช็คสินค้าคงคลัง</code></pre>
      <div class="card highlight" style="margin-top: var(--space-md);">
        <strong>การเรียกใช้นำเข้า:</strong><br>
        <code>from shop_package.billing import calculate_vat</code><br>
        <code>from shop_package import inventory</code>
      </div>
    `
  },
  {
    type: 'code',
    title: 'pip และการติดตั้งไลบรารีเสริมภายนอก',
    subtitle: 'ทำความรู้จักกับระบบติดตั้งไลบรารีกลางที่ใหญ่ที่สุดของ Python (PyPI)',
    code: '# pip คือตัวจัดการแพ็กเกจเสริมภายนอก (Package Installer for Python)
# คำสั่งรันผ่าน Terminal/Command Prompt (ห้ามพิมพ์ในไฟล์ .py)

# 1. วิธีติดตั้งแพ็กเกจเสริม
# pip install ชื่อแพ็กเกจ
# เช่น: pip install colorama requests

# 2. วิธีอัพเดทแพ็กเกจ
# pip install --upgrade requests

# 3. วิธีการลบแพ็กเกจที่ติดตั้งไว้
# pip uninstall requests

# 4. เรียกดูรายการที่ติดตั้งอยู่
# pip list',
    lang: 'bash',
    note: 'ก่อนเริ่มรันคำสั่ง pip จะต้องลงชื่อหรือตรวจสอบในระบบปฏิบัติการก่อนว่าได้ติดตั้ง Python พร้อมติดตั้ง PATH เรียบร้อยแล้ว'
  },
  {
    type: 'code',
    title: 'การใช้งาน colorama และ requests',
    subtitle: 'ตัวอย่างการประยุกต์รันแพ็กเกจเสริมที่ได้รับความนิยม',
    code: '# ตัวอย่างที่ 1: ตกแต่งสีข้อความบนหน้าจอดำด้วย colorama
from colorama import Fore, Style, init
init() # เริ่มต้นระบบ colorama

print(Fore.GREEN + "ข้อความสีเขียวแสดงว่าสำเร็จ! ✅")
print(Fore.RED + "ข้อความสีแดงเตือนว่าผิดพลาด! ❌" + Style.RESET_ALL)

# ตัวอย่างที่ 2: ดึงข้อมูลหน้าเว็บต่างๆ ด้วย requests (สมมติรันในแอปดึงราคาทองคำ)
import requests

response = requests.get("https://api.github.com")
if response.status_code == 200:
    print("เชื่อมต่อเซิร์ฟเวอร์สำเร็จ!")
    print("ประเภทเนื้อหา:", response.headers[\'content-type\'])',
    lang: 'python',
    note: 'ไลบรารีเสริมเหล่านี้มีผู้ใช้จำนวนมากพัฒนาทิ้งไว้ ทำให้เราพัฒนาโปรแกรมต่อยอดได้เร็วขึ้นในก้าวถัดไป'
  },
  {
    type: 'content',
    title: '🏆 สรุปบทเรียน Part 2',
    icon: '📚',
    content: `
      <div class="summary-grid">
        <div class="summary-item">
          <div class="s-title">Module คืออะไร</div>
          <div class="s-body">ไฟล์ .py ที่เก็บกลุ่มฟังก์ชันและตัวแปร เพื่อให้นำเข้าโปรแกรมอื่นใช้งานได้ง่าย</div>
        </div>
        <div class="summary-item">
          <div class="s-title">import / from</div>
          <div class="s-body">คำสั่งนำเข้าไฟล์หรือไลบรารีมาตรฐานในเครื่อง เช่น math, random, datetime</div>
        </div>
        <div class="summary-item">
          <div class="s-title">Custom Module</div>
          <div class="s-body">การสร้างโมดูลขึ้นมาใช้งานเอง และบล็อกการเทสด้วย if __name__ == "__main__":</div>
        </div>
        <div class="summary-item">
          <div class="s-title">pip Package</div>
          <div class="s-body">ระบบดาวน์โหลดและติดตั้งตัวเสริมจากอินเทอร์เน็ต เช่น colorama, requests</div>
        </div>
      </div>
      <div class="card tip" style="margin-top: 20px; border-color: var(--py-green);">
        <div class="tip-icon">🧰</div>
        <div class="tip-body">
          <strong>แบบฝึกปฏิบัติ:</strong> ลองค้นหาแพ็กเกจเสริมบนอินเทอร์เน็ตเพื่อทำโปรเจกต์ ปวช. ของตัวเอง เช่น เล่นกับรูปภาพ (Pillow), เขียนโปรแกรม GUI (Tkinter), หรือสร้างแผนภูมิข้อมูล (Matplotlib) ได้เลย!
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: '✍️ โจทย์ฝึกปฏิบัติท้ายบทเรียน Part 2',
    icon: '💻',
    content: `
      <p>ให้นักเรียนนำความรู้ด้านโมดูลไปแก้ไขโจทย์เพื่อทบทวนทักษะ:</p>
      <div style="margin-top: var(--space-md);">
        <div class="card highlight" style="border-color: var(--py-blue);">
          <strong>โจทย์ข้อที่ 1: ระบบเดาตัวเลขแบบสุ่ม 🎲</strong><br>
          จงสร้างโปรแกรมเกมทายใจคอมพิวเตอร์ โดยนำเข้าโมดูล <code>random</code> เพื่อสุ่มตัวเลข 1-100 ไว้ในตัวแปร และให้วนซ้ำรับอินพุตตัวเลขจากผู้เล่นทางหน้าจอจนกว่าผู้เล่นจะทายถูก โดยบอกคำใบ้ "มากเกินไป" หรือ "น้อยเกินไป" ในแต่ละครั้ง
        </div>
        <div class="card highlight" style="border-color: var(--py-yellow);">
          <strong>โจทย์ข้อที่ 2: ระบบนับถอยหลังสู่วันส่งงาน 📅</strong><br>
          จงใช้โมดูล <code>datetime</code> เพื่อคำนวณและแสดงจำนวนวัน (Days) ที่เหลืออยู่ในการทำมินิโปรเจกต์วิชา Python โดยระบุกำหนดการวันส่งโครงงานเป็นวันที่ <strong>15 กันยายน 2026</strong> และสอดคล้องกับวันปัจจุบันของเครื่อง
        </div>
      </div>
    `
  }
];
