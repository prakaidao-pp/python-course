/**
 * หน่วยที่ 5: ฟังก์ชันและโมดูล (Part 1 — ฟังก์ชัน)
 * วิชาการเขียนโปรแกรมคอมพิวเตอร์ (Python) รหัสวิชา 21900-1001
 */
const unit5_1Data = [
  {
    type: 'title',
    icon: '⚙️',
    title: 'หน่วยที่ 5 (Part 1)<br><span class="gradient-text">ฟังก์ชัน (Functions)</span>',
    subtitle: 'เรียนรู้หลักการเขียนฟังก์ชันเพื่อจัดระเบียบโค้ด นำโค้ดกลับมาใช้ซ้ำ และการแบ่งงานออกเป็นส่วนย่อยอย่างมีประสิทธิภาพ — สำหรับระดับ ปวช.'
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
            <strong>เข้าใจหลักการทำงานของฟังก์ชัน</strong>
            <p>อธิบายความหมายและประโยชน์ของการใช้ฟังก์ชันในภาษา Python ได้ถูกต้อง</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div class="step-body">
            <strong>สร้างและเรียกใช้งานฟังก์ชันได้</strong>
            <p>ประกาศฟังก์ชันด้วยคำสั่ง <code>def</code> และสามารถส่งผ่านค่าพารามิเตอร์แบบต่างๆ ได้</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div class="step-body">
            <strong>จัดการผลลัพธ์ของฟังก์ชันได้</strong>
            <p>เข้าใจคำสั่ง <code>return</code> ทั้งการส่งคืนค่าเดียว คืนหลายค่า หรือไม่คืนค่าใดๆ (Void)</p>
          </div>
        </div>
        <div class="step">
          <div class="step-num">4</div>
          <div class="step-body">
            <strong>เขียนฟังก์ชันระดับสูงเบื้องต้นได้</strong>
            <p>อธิบายและเขียน Lambda function, Nested functions และฟังก์ชันแบบ Recursion เบื้องต้นได้</p>
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'split',
    title: 'ฟังก์ชันคืออะไร?',
    left: `
      <p>ลองจินตนาการถึง <strong>"เครื่องคั้นน้ำผลไม้"</strong> 🍊</p>
      <ul>
        <li>เราแค่โยน <strong>ส้ม</strong> ลงไป (Input / Parameter)</li>
        <li>เครื่องจะทำงานตามขั้นตอนคั้น (Process)</li>
        <li>เราจะได้ <strong>น้ำส้ม</strong> ออกมา (Output / Return)</li>
      </ul>
      <p style="margin-top: var(--space-md);">ฟังก์ชันก็คือ <strong>"กลุ่มของคำสั่ง"</strong> ที่เรานำมารวมกันและตั้งชื่อไว้ เพื่อนำมาเรียกใช้ทำงานซ้ำๆ ได้ทันทีโดยไม่ต้องเขียนโค้ดเหล่านั้นใหม่</p>
    `,
    right: `
      <div class="info-box info-box--tip">
        <div class="info-box__title">💡 ทำไมต้องใช้ฟังก์ชัน?</div>
        <div class="info-box__content" style="font-size: 0.9rem;">
          1. <strong>ลดการเขียนโค้ดซ้ำ (Reusability):</strong> เขียนโค้ดสูตรคำนวณครั้งเดียว เรียกใช้ได้เป็นร้อยครั้ง<br>
          2. <strong>โค้ดเป็นระเบียบ (Readability):</strong> แบ่งโปรแกรมขนาดใหญ่ออกเป็นชิ้นย่อยๆ ที่เข้าใจง่าย<br>
          3. <strong>บำรุงรักษาง่าย (Maintainability):</strong> เมื่อคำนวณผิดพลาด แก้ไขที่จุดเดียว ส่งผลกระทบทุกที่ทันที
        </div>
      </div>
    `
  },
  {
    type: 'code',
    title: 'การสร้างฟังก์ชันด้วย def',
    subtitle: 'การใช้คีย์เวิร์ด def (Define) ในการประกาศสร้างฟังก์ชันใหม่',
    code: `# โครงสร้างพื้นฐาน:
# def ชื่อฟังก์ชัน(พารามิเตอร์1, พารามิเตอร์2):
#     คำสั่งทำงานภายในฟังก์ชัน
#     return ผลลัพธ์

# 1. ฟังก์ชันอย่างง่ายแบบไม่มีการรับค่า
def say_hello():
    print("สวัสดีครับเพื่อนๆ ปวช.!")

# 2. ฟังก์ชันที่มีการรับค่าพารามิเตอร์
def greet_user(name):
    print(f"ยินดีต้อนรับคุณ {name} เข้าสู่บทเรียน Python 🐍")`,
    lang: 'python',
    note: 'ใน Python การย่อหน้า (Indentation / Tab) มีความสำคัญมาก ทุกคำสั่งที่อยู่ในฟังก์ชันต้องเคาะเยื้องเข้าไปเท่ากัน (ปกติคือ 4 เคาะ)'
  },
  {
    type: 'code',
    title: 'การเรียกใช้งานฟังก์ชัน (Function Calling)',
    subtitle: 'การสั่งให้คำสั่งที่อยู่ในฟังก์ชันเริ่มทำงาน',
    code: '# ประกาศสร้างฟังก์ชันไว้ก่อน
def say_hello():
    print("สวัสดีครับเพื่อนๆ ปวช.!")
    print("กำลังเรียนเรื่องฟังก์ชัน...")

# การเรียกใช้งาน (Calling) — ทำได้โดยการเขียนชื่อฟังก์ชันตามด้วยเครื่องหมายวงเล็บ ()
say_hello()

# เรียกใช้งานกี่ครั้งก็ได้ตามต้องการ
print("--- เรียกครั้งที่ 2 ---")
say_hello()',
    lang: 'python',
    note: 'ถ้าเราแค่เขียน <code>def</code> แต่ไม่ได้พิมพ์คำสั่งเรียกใช้ในโปรแกรมหลัก ฟังก์ชันนั้นจะถูกเก็บไว้ในหน่วยความจำเฉยๆ โดยไม่แสดงผลงานใดๆ ออกมา'
  },
  {
    type: 'code',
    title: 'พารามิเตอร์ และ อาร์กิวเมนต์',
    subtitle: 'การส่งข้อมูลจากภายนอกเข้าสู่ฟังก์ชันเพื่อประมวลผล',
    code: '# name คือ "พารามิเตอร์" (Parameter) คือตัวแปรที่จองไว้รับค่าในฟังก์ชัน
def greet(name):
    print(f"สวัสดีคุณ {name}")

# "สมชาย" คือ "อาร์กิวเมนต์" (Argument) คือค่าจริงๆ ที่เราส่งเข้าไป
greet("สมชาย") 
greet("สมหญิง")

# ตัวอย่างฟังก์ชันรับ 2 ค่าเพื่อบวกเลข
def add_numbers(num1, num2):
    total = num1 + num2
    print(f"ผลรวมของ {num1} + {num2} = {total}")

add_numbers(15, 20) # ส่ง 15 เข้า num1 และส่ง 20 เข้า num2',
    lang: 'python',
    note: '<strong>พารามิเตอร์ (Parameter):</strong> ตัวแปรที่เขียนตอนนิยามฟังก์ชัน<br><strong>อาร์กิวเมนต์ (Argument):</strong> ค่าจริงที่ส่งเข้าไปตอนเรียกใช้ฟังก์ชัน'
  },
  {
    type: 'code',
    title: 'ค่าเริ่มต้นของพารามิเตอร์ (Default Parameters)',
    subtitle: 'การกำหนดค่าล่วงหน้าให้พารามิเตอร์ เผื่อในกรณีที่ผู้ใช้ไม่ได้ส่งอาร์กิวเมนต์มา',
    code: '# กำหนดให้ country มีค่าเริ่มต้นเป็น "ไทย"
def show_profile(name, country="ไทย"):
    print(f"ชื่อ: {name} | ประเทศ: {country}")

# 1. เรียกโดยส่งอาร์กิวเมนต์มาครบทั้งสองค่า
show_profile("มิกกี้", "ญี่ปุ่น")

# 2. เรียกโดยส่งเฉพาะชื่อ (ประเทศจะดึงค่าเริ่มต้น "ไทย" มาใช้อัตโนมัติ)
show_profile("สมชาย")
show_profile("สมศักดิ์")',
    lang: 'python',
    note: '<strong>กฎข้อสำคัญ:</strong> พารามิเตอร์ที่มีค่าเริ่มต้น (Default Parameter) จะต้องถูกเขียนไว้ <strong>ด้านหลังสุด</strong> ของรายการพารามิเตอร์เสมอ'
  },
  {
    type: 'code',
    title: 'Keyword Arguments & *args, **kwargs',
    subtitle: 'เทคนิคการส่งอาร์กิวเมนต์ตามชื่อ และการส่งค่าเข้ามาแบบไม่จำกัดจำนวน',
    code: '# 1. Keyword Arguments (ส่งตามชื่อตัวแปร ไม่ต้องเรียงลำดับ)
def divide(a, b):
    print(f"ตัวตั้ง {a} หารด้วย {b} = {a/b}")

divide(b=5, a=20) # ได้ผลลัพธ์ปกติ แม้จะสลับตำแหน่ง

# 2. *args (Arbitrary Arguments - รับค่าหลายๆ ค่าในรูปแบบของ Tuple)
def sum_all(*numbers):
    total = sum(numbers)
    print(f"ผลรวมค่าทั้งหมด: {total}")

sum_all(10, 20, 30)       # คืนค่า 60
sum_all(1, 2, 3, 4, 5, 6) # คืนค่า 21

# 3. **kwargs (Arbitrary Keyword Arguments - รับค่าในลักษณะ Dictionary Key-Value)
def show_detail(**data):
    for key, value in data.items():
        print(f"{key}: {value}")

show_detail(name="ชาลี", age=17, grade="ปวช.2")',
    lang: 'python',
    note: 'เครื่องหมาย <code>*</code> หน้า args หมายถึงให้มัดรวมค่าเป็น Tuple ส่วน <code>**</code> หน้า kwargs หมายถึงให้มัดรวมเป็น Dictionary'
  },
  {
    type: 'code',
    title: 'การคืนค่าด้วย return',
    subtitle: 'การส่งมอบผลลัพธ์กลับไปยังตำแหน่งที่เรียกใช้งานฟังก์ชัน',
    code: '# ฟังก์ชันที่ไม่มี return จะทำหน้าที่สั่งแสดงผลเฉยๆ (Void)
# ฟังก์ชันที่มี return จะ "คายค่า" กลับออกมาเพื่อให้เรานำไปใช้คำนวณต่อได้

def calculate_area(width, height):
    area = width * height
    return area # ส่งค่า area กลับออกไป

# รับค่าที่ถูกคายกลับมาจากฟังก์ชันใส่ไว้ในตัวแปร
my_kitchen = calculate_area(3, 4)
my_living_room = calculate_area(5, 6)

total_house_area = my_kitchen + my_living_room
print(f"พื้นที่บ้านรวม = {total_house_area} ตารางเมตร")',
    lang: 'python',
    note: 'เมื่อคำสั่งรันไปเจอคำสั่ง <code>return</code> ฟังก์ชันจะหยุดการทำงานลงทันที โค้ดที่เขียนอยู่หลังจากคำสั่ง <code>return</code> ในฟังก์ชันจะไม่ถูกประมวลผล'
  },
  {
    type: 'code',
    title: 'การคืนค่าหลายค่า (Return Multiple Values)',
    subtitle: 'ความสามารถพิเศษของภาษา Python ในการ return ข้อมูลพร้อมกันหลายตัวแปร',
    code: '# คืนค่าทั้งผลบวกและผลลบพร้อมกัน
def calculator(num1, num2):
    sum_result = num1 + num2
    diff_result = num1 - num2
    return sum_result, diff_result # Python จะมัดค่าเป็น Tuple คืนกลับไป

# การรับค่าสามารถใช้การกระจายตัวแปร (Unpacking)
add_val, sub_val = calculator(50, 20)

print(f"ผลบวก = {add_val}")
print(f"ผลลบ = {sub_val}")

# หรือถ้ารับด้วยตัวแปรเดียว จะได้ชนิดข้อมูล Tuple
both_results = calculator(10, 5)
print(both_results) # (15, 5)',
    lang: 'python',
    note: 'การส่งคืนค่าหลายค่าใช้เครื่องหมายจุลภาค <code>,</code> คั่นระหว่างค่า ซึ่งสะดวกมากในการเขียนโปรแกรมระดับสูง'
  },
  {
    type: 'code',
    title: 'ขอบเขตของตัวแปร (Variable Scope)',
    subtitle: 'การเข้าถึงตัวแปรในส่วนต่างๆ ของโปรแกรม: Local vs Global',
    code: '# Global Variable: ตัวแปรภายนอก ทุกคนมองเห็นและเรียกใช้ได้
school_name = "วิทยาลัยเทคโนโลยีไอที"

def show_info():
    # Local Variable: ตัวแปรภายในฟังก์ชัน ใช้งานได้เฉพาะในนี้เท่านั้น
    student_name = "สมเกียรติ"
    print(f"นักเรียน: {student_name}")
    print(f"โรงเรียน: {school_name}") # เรียกใช้ Global ได้ปกติ

show_info()

# print(student_name) # ❌ จะเกิด Error! เพราะภายนอกมองไม่เห็นตัวแปรภายในฟังก์ชัน

# การแก้ไขตัวแปร Global ในฟังก์ชัน ต้องใช้คีย์เวิร์ด global
counter = 0
def update_counter():
    global counter # บอกให้รู้ว่าจะแก้ไขค่าของ counter ข้างนอกนะ
    counter += 1

update_counter()
print(f"ค่า counter ล่าสุด: {counter}") # แสดงผล: 1',
    lang: 'python',
    note: 'ตัวแปรที่สร้างในฟังก์ชันเปรียบเสมือนของใช้ส่วนตัวในบ้าน (Local) คนข้างนอกจะมองไม่เห็นและหยิบไปใช้ไม่ได้'
  },
  {
    type: 'code',
    title: 'ฟังก์ชันซ้อนฟังก์ชัน (Nested Functions)',
    subtitle: 'การสร้างฟังก์ชันซ้อนอยู่ภายในฟังก์ชันอื่น',
    code: '# ฟังก์ชันนอก (Outer Function)
def outer_story(hero_name):
    print("เริ่มเรื่อง: กาลครั้งหนึ่งนานมาแล้ว...")
    
    # ฟังก์ชันใน (Inner / Nested Function) ทำงานเป็นตัวช่วยภายในเท่านั้น
    def inner_action():
        print(f"ฮีโร่ {hero_name} กำลังต่อสู้กับมังกรพ่นไฟ! 🐉")
    
    # เรียกใช้ฟังก์ชันภายในตัวมันเอง
    inner_action()
    print("จบเรื่อง: และทุกคนก็มีความสุข")

outer_story("รามเกียรติ์")

# inner_action() # ❌ เกิด Error! เพราะภายนอกไม่สามารถเข้าถึงฟังก์ชันชั้นในได้โดยตรง',
    lang: 'python',
    note: 'การทำ Nested Function มักนำมาประยุกต์ใช้ในการจัดระบบงานที่ซับซ้อน หรือการสร้างคำสั่งรูปแบบพิเศษเฉพาะจุด'
  },
  {
    type: 'code',
    title: 'Lambda Function',
    subtitle: 'การสร้างฟังก์ชันนิรนาม (Anonymous Function) แบบสั้นๆ ในบรรทัดเดียว',
    code: '# รูปแบบ: lambda พารามิเตอร์: นิพจน์ที่ทำงานเสร็จแล้วคืนค่าเลย

# 1. เขียนแบบปกติ
def double_normal(x):
    return x * 2

# 2. เขียนแบบย่อด้วย Lambda
double_lambda = lambda x: x * 2

print(double_normal(5))
print(double_lambda(5))

# ตัวอย่างการใช้งาน Lambda กับการเปรียบเทียบหรือหาค่า
multiply = lambda a, b: a * b
print(multiply(4, 5)) # 20

is_even = lambda n: n % 2 == 0
print(is_even(8))  # True
print(is_even(7))  # False',
    lang: 'python',
    note: 'นิยมใช้ในกรณีที่ต้องการส่งฟังก์ชันสั้นๆ ไปเป็นอาร์กิวเมนต์ให้กับฟังก์ชันอื่น เช่น การเรียงลำดับ หรือการฟิลเตอร์กรองข้อมูล'
  },
  {
    type: 'code',
    title: 'ฟังก์ชัน Built-in ที่สำคัญ',
    subtitle: 'ฟังก์ชันพื้นฐานที่ติดตั้งมาพร้อมกับภาษา Python ให้ใช้งานได้ทันที',
    code: '# 1. len() — หาความยาวของข้อมูล
print(len("Python"))       # 6

# 2. type() — ตรวจสอบชนิดข้อมูล
print(type(5.5))           # <class \'float\'>

# 3. int(), str(), float() — แปลงชนิดข้อมูล
print(int("100") + 50)     # 150

# 4. print() และ input() — แสดงผลและรับข้อมูล
name = "สมใจ" # หรือ name = input("กรอกชื่อของคุณ: ")
print("ยินดีต้อนรับ", name)

# 5. range() — สร้างลำดับตัวเลข
print(list(range(1, 6)))   # [1, 2, 3, 4, 5]',
    lang: 'python',
    note: 'ฟังก์ชัน Built-in เหล่านี้สร้างขึ้นเพื่อช่วยเหลือโปรแกรมเมอร์ โดยที่เราไม่ต้องลงมือเขียนระบบเหล่านี้ขึ้นมาใหม่เองทั้งหมด'
  },
  {
    type: 'code',
    title: 'ฟังก์ชันเรียกตัวเอง (Recursion)',
    subtitle: 'การนิยามฟังก์ชันที่เรียกใช้งานตัวเองภายในโครงสร้างคำสั่ง',
    code: '# ตัวอย่างฟังก์ชันนับถอยหลัง (Countdown)
def countdown(n):
    if n <= 0:
        print("🚀 ปล่อยตัวสำเร็จ!")
    else:
        print(n)
        countdown(n - 1) # ฟังก์ชันเรียกใช้ตัวเองอีกรอบโดยลดค่า n ลงทีละ 1

countdown(3)

# ตัวอย่างการคำนวณ Factorial (5! = 5 x 4 x 3 x 2 x 1)
def factorial(n):
    if n == 1: # Base Case: จุดสิ้นสุดเพื่อป้องกันการทำงานวนรอบไม่รู้จบ
        return 1
    return n * factorial(n - 1) # Recursive Case

print(f"5! = {factorial(5)}") # ผลลัพธ์: 120',
    lang: 'python',
    note: '<strong>สำคัญมาก:</strong> ทุกฟังก์ชัน Recursion ต้องมี <strong>Base Case (เงื่อนไขหยุดวน)</strong> เสมอ ไม่อย่างนั้นโปรแกรมจะวนซ้ำจนหน่วยความจำล้นและค้าง (RecursionError)'
  },
  {
    type: 'content',
    title: '💡 Best Practices การเขียนฟังก์ชัน',
    icon: '✨',
    content: `
      <p>การเขียนฟังก์ชันที่ดี ช่วยให้งานเขียนโปรแกรมราบรื่นขึ้นในอนาคต:</p>
      <div style="margin-top: var(--space-md);">
        <ul>
          <li><strong>กฎหน้าที่เดียว (Single Responsibility):</strong> 1 ฟังก์ชันควรทำงานเฉพาะเจาะจงเรื่องเดียวเท่านั้น เช่น ฟังก์ชันคำนวณภาษี ไม่ควรทำหน้าที่ปริ้นผลลัพธ์หรือไปรับค่าตัวแปรอื่นเข้ามา</li>
          <li><strong>การตั้งชื่อ (Naming Convention):</strong> ใช้ตัวอักษรพิมพ์เล็กคั่นด้วยเครื่องหมายขีดล่าง (snake_case) เช่น <code>calculate_vat()</code>, <code>find_student_by_id()</code></li>
          <li><strong>ความกระชับ (Keep it Short):</strong> ฟังก์ชันไม่ควรยาวเกิน 20-30 บรรทัด หากเริ่มยาวเกินไปควรหาทางแยกออกเป็นฟังก์ชันย่อยๆ</li>
          <li><strong>การเขียนเอกสาร (Docstrings):</strong> อธิบายการทำงานของฟังก์ชันไว้ที่บรรทัดแรกสุดของฟังก์ชันด้วยเครื่องหมาย <code>"""คำอธิบาย"""</code></li>
        </ul>
      </div>
    `
  },
  {
    type: 'content',
    title: '🏆 สรุปบทเรียน Part 1',
    icon: '📚',
    content: `
      <div class="summary-grid">
        <div class="summary-item">
          <div class="s-title">def name():</div>
          <div class="s-body">การนิยามสร้างฟังก์ชันใหม่ด้วยคำสั่ง def และเรียกใช้งานด้วย วงเล็บ ()</div>
        </div>
        <div class="summary-item">
          <div class="s-title">Parameters & Args</div>
          <div class="s-body">การส่งข้อมูลเข้าทางตัวแปรพารามิเตอร์ และส่งค่าจริงผ่านอาร์กิวเมนต์</div>
        </div>
        <div class="summary-item">
          <div class="s-title">Return Value</div>
          <div class="s-body">การใช้ return เพื่อคายค่ากลับออกจากฟังก์ชัน สามารถคายคืนได้หลายตัวแปร</div>
        </div>
        <div class="summary-item">
          <div class="s-title">Scope, Lambda & Recursion</div>
          <div class="s-body">ขอบเขต Local/Global, การเขียนฟังก์ชันสั้นบรรทัดเดียว และการเรียกตนเองทำงาน</div>
        </div>
      </div>
      <div class="card tip" style="margin-top: 20px; border-color: var(--py-yellow);">
        <div class="tip-icon">🎯</div>
        <div class="tip-body">
          <strong>ฝึกปฏิบัติจริง:</strong> ทดลองสร้างฟังก์ชันสำหรับงานประจำวัน เช่น การเปลี่ยนอุณหภูมิ C เป็น F, การคำนวณเกรดเฉลี่ย, หรือการคำนวณโปรโมชั่นร้านอาหาร เพื่อพัฒนาฝีมือกันครับ
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: '✍️ โจทย์ฝึกปฏิบัติท้ายบทเรียน Part 1',
    icon: '💻',
    content: `
      <p>ให้นักเรียนฝึกเขียนโปรแกรมภาษา Python โดยนำความรู้เรื่องฟังก์ชันไปแก้โจทย์ดังนี้:</p>
      <div style="margin-top: var(--space-md);">
        <div class="card highlight" style="border-color: var(--py-blue);">
          <strong>โจทย์ข้อที่ 1: ฟังก์ชันคำนวณเกรดวิชา Python 📊</strong><br>
          จงสร้างฟังก์ชันชื่อ <code>grade_calculator(score)</code> รับพารามิเตอร์เป็นคะแนน (0-100) แล้วให้ <code>return</code> ค่าเกรดกลับมาตามเงื่อนไข:<br>
          - 80 คะแนนขึ้นไป ได้ "A"<br>
          - 70-79 คะแนน ได้ "B"<br>
          - 60-69 คะแนน ได้ "C"<br>
          - ต่ำกว่า 60 คะแนน ได้ "F"
        </div>
        <div class="card highlight" style="border-color: var(--py-yellow);">
          <strong>โจทย์ข้อที่ 2: ฟังก์ชันกรองเฉพาะเลขคู่ 🔍</strong><br>
          จงใช้ความรู้เรื่อง <code>def</code> หรือ <code>lambda</code> ร่วมกับ Loop หรือ List เพื่อสร้างฟังก์ชันชื่อ <code>filter_even_numbers(numbers_list)</code> กรองเอาเฉพาะตัวเลขที่เป็นเลขคู่จากลิสต์ที่ส่งเข้าไป คืนค่ากลับมาเป็นลิสต์ชุดใหม่
        </div>
      </div>
    `
  }
];
