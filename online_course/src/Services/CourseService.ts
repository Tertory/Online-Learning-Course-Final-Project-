import type { Course } from "../types/course"

export async function getCourses(): Promise<Course[]> {
  const res = await fetch("http://localhost:3005/courses");
  return res.json();
  
}