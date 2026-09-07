# คู่มือสร้าง Carousel/Card (แบบ Udemy) — อธิบายทีละบรรทัด

อ้างอิงจากโปรเจกต์จริง: `online_course` (React + Vite + TypeScript + react-router)

แบ่งเป็น 4 ชั้น เรียงตามลำดับที่ต้องลงมือทำจริง: **Data → Component → Behavior → Navigation**

---

## ชั้น 1: Data layer

**หน้าที่ของชั้นนี้**: กำหนดว่า "ข้อมูล 1 คอร์สหน้าตาเป็นยังไง" (type) แล้วเตรียมข้อมูลตัวอย่างไว้ทดสอบ (mock) ก่อนมี API จริง

### ไฟล์ 1.1 — `src/types/course.ts`

```ts
export interface CourseDetail {
  id: string;
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  coursesDtl: CourseDetail[];
}
```

อธิบายทุกบรรทัด:

| บรรทัด | ความหมาย |
|---|---|
| `export interface CourseDetail {` | ประกาศ type ใหม่ชื่อ `CourseDetail` — `export` แปลว่าไฟล์อื่น import ไปใช้ได้ |
| `id: string;` | field ชื่อ `id` ต้องเป็นชนิดข้อมูล string (เครื่องหมาย `;` ปิดท้ายแต่ละ field) |
| `title: string;` / `duration: string;` | เหมือนกัน แค่ field คนละชื่อ |
| `}` | ปิดการประกาศ interface นี้ |
| `export interface Course {` | ประกาศ type อีกตัว ชื่อ `Course` (คอร์สทั้งก้อน ไม่ใช่บทเรียนย่อย) |
| `coursesDtl: CourseDetail[];` | field นี้ **ไม่ใช่ string** แต่เป็น "array ของ CourseDetail" — เครื่องหมาย `[]` ต่อท้ายชื่อ type แปลว่า "เป็น list ของสิ่งนี้" นี่คือเหตุผลที่ต้องประกาศ `CourseDetail` ไว้**ก่อน** `Course` ด้านบน เพราะถูกเรียกใช้ตรงนี้ |

**ใครเอาไปใช้ต่อ**: `mockCourse.ts` (เช็คว่าข้อมูลปลอมตรง shape ไหม), `CategoryCard.tsx` (บอกว่า prop รับอะไร), ท้ายที่สุด `CourseService.ts` และหน้ารายละเอียดคอร์ส

> **แก้ไข**: ไฟล์จริงของคุณตอนนี้ใช้ `courseDtl` (ไม่มี s) แต่ API จริงใช้ `coursesDtl` (มี s) — ต้องแก้ให้ตรงกับ API เป๊ะ ไม่งั้นตอนดึงข้อมูลจริงจะได้ `undefined` แบบไม่มี error เตือน

---

### ไฟล์ 1.2 — `src/Data/mockCourse.ts`

```ts
import type { Course } from "../types/course";

export const mockCourses: Course[] = [
  {
    id: "1",
    name: "JavaScript Fundamentals",
    description: "เรียนรู้พื้นฐาน JavaScript ตั้งแต่เริ่มต้น...",
    category: "Programming",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400",
    coursesDtl: [
      { id: "1-1", title: "Introduction to JavaScript", duration: "30 min" },
      { id: "1-2", title: "Variables and Data Types", duration: "45 min" },
    ],
  },
];
```

อธิบายทุกบรรทัด:

| บรรทัด | ความหมาย |
|---|---|
| `import type { Course } from "../types/course";` | ดึง type `Course` จากไฟล์ที่สร้างในชั้น 1.1 มาใช้เช็คความถูกต้องของข้อมูลข้างล่าง คำว่า `type` บอกว่าดึงมาแค่ตรวจสอบตอน compile ไม่มีผลตอนรันจริง |
| `export const mockCourses` | ประกาศตัวแปร (ไม่ใช่ฟังก์ชัน) ชื่อ `mockCourses` แล้ว export ให้ไฟล์อื่น import ได้ |
| `: Course[]` | บอกว่าตัวแปรนี้ต้องเป็น "array ของ Course" — ถ้า object ในนี้ field ไม่ครบหรือพิมพ์ผิด TypeScript ฟ้อง error ทันที |
| `= [ { ... } ]` | ค่าจริงที่กำหนดให้ — array ที่มี object เดียว (เพิ่มได้อีกหลาย object คั่นด้วย `,`) |
| `coursesDtl: [ {...}, {...} ]` | field นี้เป็น array ซ้อนอยู่ข้างใน object — แต่ละก้อนย่อยต้องมี `id`, `title`, `duration` ตรงตาม `CourseDetail` |

**ใครเอาไปใช้ต่อ**: `Mainpage.tsx` (loop แสดงเป็น card), ภายหลังไฟล์นี้จะถูกแทนที่ด้วยการดึง API จริงผ่าน `CourseService`

---

## ชั้น 2: Component structure

**หน้าที่ของชั้นนี้**: สร้าง UI ที่รับข้อมูล 1 คอร์ส มาแสดงเป็นการ์ด แล้วมี "กล่องครอบ" ไว้จัดเรียงการ์ดหลายใบ

### ไฟล์ 2.1 — `src/Component/CategoryCard.tsx`

```tsx
import styles from './CategoryCard.module.css'
import type { Course } from '../types/course'

interface CategoryCardProps {
  course: Course
}

function CategoryCard({ course }: CategoryCardProps) {
  return (
    <div className={styles.card}>
      <img src={course.image} alt={course.name} />
      <p className={styles.category}>{course.category}</p>
      <h3>{course.name}</h3>
    </div>
  )
}

export default CategoryCard
```

อธิบายทุกบรรทัด (โดยเฉพาะจุดที่สงสัย):

| บรรทัด | ความหมาย |
|---|---|
| `import type { Course } from '../types/course'` | ดึง type มาจากชั้น 1.1 |
| `interface CategoryCardProps { course: Course }` | ประกาศว่า component นี้ต้องรับ props 1 ตัว ชื่อ field ว่า `course` และค่าที่ส่งเข้ามาต้องมีหน้าตาตรงตาม `Course` |
| `function CategoryCard({ course }: CategoryCardProps)` | **จุดที่สงสัย**: `{ course }` คือการ "destructure" — แกะ props object ออก แล้วดึง field ชื่อ `course` มาเป็นตัวแปรเดี่ยวๆ ให้ใช้ตรงๆ ในฟังก์ชัน (ถ้าไม่ destructure ต้องเขียน `props.course` ทุกจุด) ส่วน `: CategoryCardProps` คือบอก type ของ props object ทั้งก้อน |
| **ทำไม `course` (ตัวเล็ก) กับ `Course` (ตัวใหญ่) ไม่ชนกัน** | `course` คือ**ชื่อตัวแปร** (มีอยู่จริงตอนโปรแกรมรัน เก็บข้อมูลจริง) ส่วน `Course` คือ**ชื่อ type** (มีอยู่แค่ตอนเขียนโค้ด ใช้ตรวจสอบ พอ compile เป็น JS จริงจะหายไปเลย ไม่เหลือร่องรอย) มันคนละ "โลก" กัน TypeScript เลยให้ตั้งชื่อซ้ำกันได้ (แค่ตัวพิมพ์เล็ก/ใหญ่ต่างกันเป็น convention ที่นิยม ไม่ใช่กฎบังคับ) |
| `<img src={course.image} alt={course.name} />` | เข้าถึง field จาก object `course` ที่รับมา ด้วยจุด (`.`) |
| `{course.category}` / `{course.name}` | แสดงค่า field เป็นข้อความบนหน้าจอ |
| **ทำไมไม่เห็น `coursesDtl` ที่ไหนเลยในไฟล์นี้** | เพราะการ์ดใบนี้แสดงแค่ "ภาพรวม" (รูป, ชื่อ, หมวดหมู่) ไม่ต้องโชว์รายการบทเรียนย่อย — field `coursesDtl` มีอยู่ใน type `Course` แต่**ไม่จำเป็นต้องถูกใช้ครบทุก field ในทุกไฟล์** มันจะถูกดึงมาใช้จริงในชั้น 4 (หน้ารายละเอียดคอร์ส หลังคลิกการ์ดแล้ว) |

**ใครเอาไปใช้ต่อ**: `Mainpage.tsx` — loop ข้อมูลจาก `mockCourses` แล้วสร้าง `<CategoryCard>` ให้แต่ละคอร์ส ส่ง `course={courseItem}` เป็น prop

### ไฟล์ 2.2 — `src/Component/Carousel.tsx` (ยังไม่ได้สร้าง)

```tsx
import styles from './Carousel.module.css'
import type { ReactNode } from 'react'

interface CarouselProps {
  children: ReactNode
}

function Carousel({ children }: CarouselProps) {
  return <div className={styles.track}>{children}</div>
}

export default Carousel
```

| บรรทัด | ความหมาย |
|---|---|
| `children: ReactNode` | prop พิเศษที่ React มีให้ — คือ "อะไรก็ตามที่แปะไว้ระหว่างแท็กเปิด-ปิดของ component" เหมือนที่ `Container` ทำอยู่แล้วในโปรเจกต์คุณ |
| `{children}` | เอาสิ่งที่ถูกส่งเข้ามาห่อ ไปแสดงตรงนี้ — Carousel ไม่สนใจว่าข้างในเป็น CategoryCard กี่ใบ แค่ทำหน้าที่เป็น "กล่องเลื่อนได้" |

**ทำไมแยกจาก CategoryCard**: `Carousel` ไม่รู้จักและไม่ควรรู้จัก `Course` เลย มันแค่จัด layout ให้ลูกๆ เลื่อนได้ ส่วน `CategoryCard` ไม่รู้จักเรื่องเลื่อนซ้ายขวา แค่รู้วิธีโชว์ข้อมูล 1 คอร์ส — แยกหน้าที่กันชัดเจน ทำให้ `Carousel` เอาไปห่อ component อื่นในอนาคตได้ด้วย (เช่นวันหลังทำ carousel รีวิว)

---

## ชั้น 3: Carousel behavior — `Carousel.module.css`

```css
.track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 12px;
}
.track > * {
  scroll-snap-align: start;
}
```

| บรรทัด | ความหมาย |
|---|---|
| `display: flex;` | เรียงลูกๆ เป็นแถวแนวนอน |
| `overflow-x: auto;` | ถ้าลูกล้นความกว้าง ให้เลื่อนซ้าย-ขวาได้ |
| `scroll-snap-type: x mandatory;` | บังคับให้เลื่อนแล้ว "หยุดสนิท" ตรงจุดของแต่ละการ์ด ไม่ใช่ลอยค้างกลางๆ |
| `.track > * { scroll-snap-align: start; }` | บอกว่าลูกทุกตัว (`>` ลูกโดยตรง, `*` ทุกชนิด) ให้จุดหยุดอยู่ที่ขอบซ้ายของตัวเอง |

ไม่ต้องเขียน JavaScript จัดการปุ่มเลื่อนเอง — CSS ล้วนทำให้ครบ

**เชื่อมกับ `Mainpage.tsx`**:
```tsx
import Carousel from '../Component/Carousel'
import CategoryCard from '../Component/CategoryCard'
import { mockCourses } from '../Data/mockCourse'

function Mainpage() {
  return (
    <Container>
      <Navbar />
      <Carousel>
        {mockCourses.map((course) => (
          <CategoryCard key={course.id} course={course} />
        ))}
      </Carousel>
    </Container>
  )
}
```

| บรรทัด | ความหมาย |
|---|---|
| `mockCourses.map((course) => (...))` | วนลูปทุก object ใน array `mockCourses` ทีละตัว ตั้งชื่อตัวแปรลูป (parameter) ว่า `course` — TypeScript รู้เองว่าตัวนี้ type เป็น `Course` เพราะ `mockCourses` ถูก type ไว้เป็น `Course[]` แล้ว — ชื่อ `course` ตรงนี้ตั้งอะไรก็ได้ ไม่จำเป็นต้องซ้ำชื่อกับใน `CategoryCard.tsx` (คนละ scope กัน) |
| `<CategoryCard key={course.id} course={course} />` | สร้าง 1 การ์ดต่อ 1 คอร์ส — `key` คือสิ่งที่ React บังคับใส่เวลา render list (ใช้เช็คว่าใบไหนคือใบไหน) ส่วน `course={course}` คือส่ง object ที่ได้จากการวนลูป เข้าไปเป็น prop ชื่อ `course` ตามที่ `CategoryCardProps` กำหนดไว้ |

---

## ชั้น 4: Navigation

**หน้าที่ของชั้นนี้**: คลิกการ์ดแล้วไปหน้ารายละเอียด — ตรงนี้แหละที่ `coursesDtl` ถูกใช้จริง

### เพิ่ม route ใน `src/App.tsx`

```tsx
import CourseDetailPage from './Pages/CourseDetailPage'
...
<Routes>
  <Route path='/' element={<Mainpage />} />
  <Route path='/course/:courseId' element={<CourseDetailPage />} />
</Routes>
```
`:courseId` คือ "ช่องรับค่า" ใน URL เช่นถ้า path จริงคือ `/course/1` ตัว `courseId` จะเท่ากับ `"1"`

### แก้ `CategoryCard.tsx` ให้คลิกได้

```tsx
import { useNavigate } from 'react-router'
...
function CategoryCard({ course }: CategoryCardProps) {
  const navigate = useNavigate()
  return (
    <div className={styles.card} onClick={() => navigate(`/course/${course.id}`)}>
      ...
    </div>
  )
}
```
`useNavigate()` คืนฟังก์ชันไว้สั่งเปลี่ยนหน้า `onClick={() => navigate(...)}` แปลว่า "พอคลิก ให้เรียกฟังก์ชันเปลี่ยนหน้าไปที่ path ที่ระบุ"

### ไฟล์ใหม่ — `src/Pages/CourseDetailPage.tsx`

```tsx
import { useParams } from 'react-router'
import { mockCourses } from '../Data/mockCourse'

function CourseDetailPage() {
  const { courseId } = useParams()
  const course = mockCourses.find((c) => c.id === courseId)

  if (!course) return <div>ไม่พบคอร์ส</div>

  return (
    <div>
      <h1>{course.name}</h1>
      <p>{course.description}</p>
      <ul>
        {course.coursesDtl.map((lesson) => (
          <li key={lesson.id}>{lesson.title} — {lesson.duration}</li>
        ))}
      </ul>
    </div>
  )
}

export default CourseDetailPage
```

| บรรทัด | ความหมาย |
|---|---|
| `const { courseId } = useParams()` | ดึงค่า `:courseId` จาก URL ปัจจุบันมาเป็นตัวแปร |
| `mockCourses.find((c) => c.id === courseId)` | ค้นหาใน array ว่าคอร์สไหนมี `id` ตรงกับค่าที่ได้จาก URL — `c` ตรงนี้คือชื่อ parameter ของลูป (ตั้งชื่อสั้นๆ เพราะใช้ครั้งเดียว) `===` คือเทียบค่าว่าตรงกันไหม ได้ผลลัพธ์เป็น object เดียวหรือ `undefined` ถ้าไม่เจอ |
| `if (!course) return ...` | กันเคส หา id ไม่เจอ ไม่ให้พังทั้งหน้า |
| `course.coursesDtl.map((lesson) => (...))` | **ตรงนี้แหละที่ `coursesDtl` ถูกใช้จริงเป็นครั้งแรก** วนลูปแสดงแต่ละบทเรียนเป็น `<li>` |

---

## แก้ไฟล์ที่ผิดทาง — `src/Services/CourseService.tsx`

ตอนนี้ถูกสร้างเป็น component (มี JSX) ทั้งที่ "Service" ไม่ควรมี JSX เลย ควรเป็นแค่ฟังก์ชันดึงข้อมูล:

```ts
// เปลี่ยนชื่อไฟล์เป็น CourseService.ts (ไม่ใช่ .tsx เพราะไม่มี JSX)
import type { Course } from "../types/course";

export async function getCourses(): Promise<Course[]> {
  const res = await fetch("https://your-api.com/courses");
  return res.json();
}
```
กฎแยกให้จำ: **มี JSX/แสดงผลบนจอ → component (.tsx, ใช้ RFCE ได้) / ไม่มี JSX แค่ทำงาน logic → ฟังก์ชันธรรมดา (.ts, ไม่ต้อง RFCE)**

---

## ลำดับลงมือทำจริง (checklist)

1. แก้ `courseDtl` → `coursesDtl` ใน `types/course.ts`
2. เติมข้อมูลใน `Data/mockCourse.ts` (ตอนนี้ว่างเปล่า)
3. เติม props + JSX ใน `Component/CategoryCard.tsx`
4. เอา `CategoryCard` ไป render เดี่ยวๆ ใน `Mainpage.tsx` ทดสอบว่าขึ้นถูก
5. สร้าง `Component/Carousel.tsx` + `.module.css` ครอบ `CategoryCard` หลายใบด้วย `.map()`
6. เพิ่ม route `/course/:courseId` ใน `App.tsx`
7. ใส่ `useNavigate` ใน `CategoryCard`, สร้าง `Pages/CourseDetailPage.tsx` ใช้ `useParams` + `coursesDtl`
8. แก้ `Services/CourseService.tsx` ให้เป็นฟังก์ชันธรรมดา (`.ts`) แทน component
9. สุดท้ายค่อยสลับ `mockCourses` เป็นเรียก `getCourses()` จริงผ่าน SWR
