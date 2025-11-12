# Hotel Contract Rate Back-Office System

ระบบ Back-Office สำหรับจัดการสัญญาและอัตราค่าห้องพักโรงแรมกับเอเจนซี่

## 📋 ภาพรวมระบบ

ระบบนี้ถูกออกแบบมาสำหรับ **พนักงานโรงแรม** (ฝ่าย Sales หรือ Revenue) เพื่อจัดการ:
- สัญญา (Contracts) กับเอเจนซี่ต่างๆ
- อัตราค่าห้องพัก (Rates) ที่ตกลงกันในแต่ละสัญญา
- ข้อมูลหลัก (Master Data) ที่จำเป็นสำหรับระบบ

---

## 🎯 Modules ทั้งหมด

### Module 1: Authentication (การยืนยันตัวตน)
**หน้า Login**: `/login`
- ป้อน Email และ Password เพื่อเข้าสู่ระบบ
- ระบบเก็บ Session ใน localStorage
- **Demo Account**:
  - Email: `admin@hotel.com`
  - Password: `admin123`

**ไฟล์ที่เกี่ยวข้อง**:
- `pages/login.js` - หน้า Login
- `components/Auth/withAuth.js` - HOC สำหรับตรวจสอบ Authentication

---

### Module 2: Master Data (ข้อมูลหลัก)

#### 2.1 Agency Groups (กลุ่มเอเจนซี่)
**หน้า**: `/admin/agency-groups`
- จัดการกลุ่มเอเจนซี่ เช่น Corporate, Travel Agent, Airlines, Government, Wedding Planner
- CRUD แบบ Inline (เพิ่ม/แก้ไข/ลบในหน้าเดียว)

**ไฟล์**: `pages/admin/agency-groups.js`

#### 2.2 Agencies (เอเจนซี่)
**หน้า List**: `/admin/agencies`
**หน้า Form**: `/admin/agency-form`
- จัดการข้อมูลเอเจนซี่ (บริษัท/องค์กร)
- ข้อมูล: ชื่อ, กลุ่ม, ผู้ติดต่อ, อีเมล, เบอร์โทร, ที่อยู่, เลขผู้เสียภาษี, สถานะ

**ไฟล์**:
- `pages/admin/agencies.js` - หน้า List
- `pages/admin/agency-form.js` - หน้า Form

#### 2.3 Room Types (ประเภทห้องพัก)
**หน้า**: `/admin/room-types`
- จัดการประเภทห้องพัก เช่น Standard, Superior, Deluxe, Suite
- ข้อมูล: ชื่อ, คำอธิบาย, จำนวนคน, ขนาด, ราคาพื้นฐาน
- CRUD แบบ Inline

**ไฟล์**: `pages/admin/room-types.js`

#### 2.4 Seasons (ฤดูกาล/ช่วงเวลา)
**หน้า**: `/admin/seasons`
- จัดการฤดูกาล เช่น High Season, Low Season, Peak Season
- ข้อมูล: ชื่อ, คำอธิบาย, วันที่เริ่มต้น-สิ้นสุด, ตัวคูณราคา
- CRUD แบบ Inline

**ไฟล์**: `pages/admin/seasons.js`

---

### Module 3: Contract Management (การจัดการสัญญา)

#### 3.1 Contract List (รายการสัญญา)
**หน้า**: `/admin/contracts`
- แสดงรายการสัญญาทั้งหมด
- แสดงสถานะ: Active (ใช้งาน), Pending (รออนุมัติ), Reject (ปฏิเสธ)
- ปุ่ม: ดูเรทราคา, แก้ไข, ลบ

**ไฟล์**: `pages/admin/contracts.js`

#### 3.2 Contract Form (ฟอร์มสัญญา)
**หน้า**: `/admin/contract-form-new`
- สร้าง/แก้ไขสัญญา
- ข้อมูล:
  - ชื่อสัญญา (Contract Name)
  - เลือกเอเจนซี่ (Agency)
  - เวอร์ชัน (Version)
  - วันที่เริ่มต้น-สิ้นสุด
  - สถานะ (Status)
  - อีเมลติดต่อ
  - ไฟล์ลายเซ็น (Signature File)
  - หมายเหตุ (Remark)

**ไฟล์**: `pages/admin/contract-form-new.js`

---

### Module 4: Rate Management (การจัดการเรทราคา) ⭐ ส่วนที่ซับซ้อนที่สุด

#### 4.1 Contract Rates (เรทราคาในสัญญา)
**หน้า**: `/admin/contract-rates?contractId={id}`
- แสดงเรทราคาทั้งหมดที่ผูกกับสัญญา 1 ฉบับ
- ฟอร์มเพิ่ม/แก้ไขเรท (อยู่ในหน้าเดียวกัน)
- ข้อมูลเรท:
  - Season (ฤดูกาล)
  - Group (กลุ่มเอเจนซี่)
  - Room Type (ประเภทห้อง)
  - From Date - To Date (ช่วงวันที่)
  - BAR Price (ราคาปกติ)
  - Offer Price (ราคาที่ตกลงกัน)
  - Discount (ส่วนลด % - คำนวณอัตโนมัติ)

**ไฟล์**: `pages/admin/contract-rates.js`

---

## 📁 โครงสร้างไฟล์

```
cra-frontend/
├── pages/
│   ├── login.js                          # หน้า Login
│   └── admin/
│       ├── agencies.js                   # Agency List
│       ├── agency-form.js                # Agency Form
│       ├── agency-groups.js              # Agency Group Management
│       ├── room-types.js                 # Room Type Management
│       ├── seasons.js                    # Season Management
│       ├── contracts.js                  # Contract List
│       ├── contract-form-new.js          # Contract Form
│       └── contract-rates.js             # Rate Management
├── components/
│   └── Auth/
│       └── withAuth.js                   # Authentication HOC
├── data/
│   ├── mockMasterData.js                 # Mock Data ทั้งหมด
│   └── mockContracts.js                  # Mock Data เก่า (ยังใช้อยู่)
├── layouts/
│   └── Admin.js                          # Admin Layout
└── routes.js                             # Navigation Routes
```

---

## 🗄️ Mock Data

ไฟล์ `data/mockMasterData.js` มีข้อมูลตัวอย่างทั้งหมด:
- **agencyGroups**: 5 กลุ่ม
- **agencies**: 5 เอเจนซี่
- **roomTypes**: 6 ประเภทห้อง
- **seasons**: 5 ฤดูกาล
- **contracts**: 5 สัญญา
- **rates**: 5 เรทราคา

---

## 🚀 วิธีใช้งาน

### 1. เข้าสู่ระบบ
1. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000/login`
2. ใช้ Demo Account:
   - Email: `admin@hotel.com`
   - Password: `admin123`
3. กด "เข้าสู่ระบบ"

### 2. จัดการข้อมูลหลัก (Master Data)
ก่อนสร้างสัญญา ควรเตรียมข้อมูลหลักให้พร้อม:
1. **Agency Groups**: สร้างกลุ่มเอเจนซี่
2. **Agencies**: สร้างเอเจนซี่และเลือกกลุ่ม
3. **Room Types**: สร้างประเภทห้องพัก
4. **Seasons**: สร้างฤดูกาล/ช่วงเวลา

### 3. สร้างสัญญา (Contract)
1. ไปที่ "Contracts" ในเมนู
2. คลิกปุ่ม "+" เพื่อสร้างสัญญาใหม่
3. กรอกข้อมูล:
   - ชื่อสัญญา
   - เลือกเอเจนซี่
   - กำหนดวันที่เริ่มต้น-สิ้นสุด
   - เลือกสถานะ
   - อัปโหลดไฟล์ลายเซ็น (ถ้ามี)
4. กด "บันทึกสัญญา"

### 4. จัดการเรทราคา (Rates)
1. ในหน้า "Contracts" คลิกไอคอน "ตา" (View) ที่สัญญาที่ต้องการ
2. จะเข้าสู่หน้า "Rate Management"
3. เพิ่มเรทใหม่:
   - เลือก Season
   - เลือก Group
   - เลือก Room Type
   - กำหนดช่วงวันที่ (From Date - To Date)
   - ใส่ราคา BAR (ราคาปกติ)
   - ใส่ราคา Offer (ราคาที่ตกลงกัน)
4. กด "เพิ่มเรท"
5. ระบบจะคำนวณ Discount % อัตโนมัติ

---

## 🎨 UI/UX Features

- **Material-UI Design**: ใช้ Material-UI components
- **Responsive**: รองรับทุกขนาดหน้าจอ
- **Color Coding**: 
  - สถานะ Active = สีน้ำเงิน
  - สถานะ Pending = สีเทา
  - สถานะ Reject = สีแดง
- **Inline Editing**: บางหน้าใช้ Inline Form (Agency Groups, Room Types, Seasons, Rates)
- **Separate Form**: บางหน้าใช้ Form แยก (Agencies, Contracts)

---

## 🔄 Workflow ตัวอย่าง

### สร้างสัญญาใหม่กับ Travel Agent
1. **เตรียมข้อมูล**:
   - สร้าง Agency Group: "Travel Agent"
   - สร้าง Agency: "Amazing Tours Co., Ltd."
   - สร้าง Room Types: "Deluxe Room", "Suite Room"
   - สร้าง Season: "High Season 2025"

2. **สร้างสัญญา**:
   - ชื่อสัญญา: "Amazing Tours Annual 2025"
   - เลือก Agency: "Amazing Tours Co., Ltd."
   - วันที่: 2025-01-01 ถึง 2025-12-31
   - สถานะ: "Active"

3. **เพิ่มเรทราคา**:
   - Season: "High Season 2025"
   - Group: "Travel Agent"
   - Room Type: "Deluxe Room"
   - From: 2025-11-01, To: 2025-12-31
   - BAR: 3,000 บาท
   - Offer: 2,400 บาท (ลด 20%)

---

## 🛠️ การพัฒนาต่อ

### ฟีเจอร์ที่ควรเพิ่ม:
1. **Backend Integration**: เชื่อมกับ API จริง
2. **File Upload**: อัปโหลดไฟล์ลายเซ็นไปยัง Server
3. **Export**: Export ข้อมูลเป็น Excel/PDF
4. **Search & Filter**: ค้นหาและกรองข้อมูล
5. **Pagination**: แบ่งหน้าสำหรับข้อมูลจำนวนมาก
6. **Validation**: เพิ่ม Validation ที่ซับซ้อนขึ้น
7. **Audit Log**: บันทึกประวัติการแก้ไข
8. **Role-Based Access**: จำกัดสิทธิ์ตาม Role

---

## 📝 หมายเหตุ

- ระบบนี้ใช้ Mock Data ทั้งหมด (ไม่มี Backend)
- การบันทึกข้อมูลจะเก็บใน State เท่านั้น (Refresh หน้าจะหายไป)
- ในระบบจริงต้องเชื่อมกับ Backend API
- Authentication ใช้ localStorage (ไม่ปลอดภัยสำหรับ Production)

---

## 👨‍💻 สำหรับ Developer

### รัน Development Server:
```bash
npm run dev
```

### เข้าถึงระบบ:
- Login: `http://localhost:3000/login`
- Admin: `http://localhost:3000/admin/contracts`

### Navigation Menu:
- Contracts
- Agencies
- Agency Groups
- Room Types
- Seasons

---

## ✅ สรุป

ระบบนี้ครอบคลุมทั้ง 4 Module ตามที่ระบุ:
1. ✅ Authentication (Login)
2. ✅ Master Data (Agency, Agency Group, Room Type, Season)
3. ✅ Contract Management (List + Form)
4. ✅ Rate Management (List + Form ในหน้าเดียว)

พร้อมใช้งานทันที! 🎉

