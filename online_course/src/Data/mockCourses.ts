import type {Course} from '../types/course'

export const mockCourses: Course[] = [
  {
    id: "1",
    name: "JavaScript Fundamentals",
    description: "เรียนรู้พื้นฐาน JavaScript ตั้งแต่เริ่มต้น รวมถึง Variables, Functions, Arrays, Objects และอื่นๆ",
    category: "Programming",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400",
    coursesDtl: [
      { id: "1-1", title: "Introduction to JavaScript", duration: "30 min" },
      { id: "1-2", title: "Variables and Data Types", duration: "45 min" },
      { id: "1-3", title: "Functions", duration: "60 min" },
    ],
  },
];