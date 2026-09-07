import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import styles from './Mainpage.module.css'
import Navbar from '../Component/Navbar';
import Container from '../Component/Container';
import PicDash from '../Component/PicDash';

import Carousel from '../Component/Carousel';
import CategoryCard from '../Component/CategoryCard';
import {getCourses} from '../Services/CourseService'
import type { Course } from '../types/course';

import { useState,useEffect } from 'react';



function Mainpage() {
  const [courses,setCourses] = useState<Course[]>([])

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => console.error("fetch พัง:", err))
  }, [])

  return (
    <Container>
      <Navbar />
      <PicDash />
      <Carousel>
       {courses.map((course) => (
        <CategoryCard key={course.id} course={course}/>
       ))}
      </Carousel>

    </Container>
  )
}

export default Mainpage
    