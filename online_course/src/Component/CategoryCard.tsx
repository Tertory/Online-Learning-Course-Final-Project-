import styles from './CategoryCard.module.css'
import type {Course} from '../types/course'

interface CategoryCardProps {
  course: Course
}

function CategoryCard({course}:CategoryCardProps) {
  return (
    <div className={styles.CategoryCard}>
      <img src={course.image} alt={course.name} />
      <p>{course.name}</p>
    </div>
  )
}

export default CategoryCard