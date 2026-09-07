import styles from './Carousel.module.css'
import type { ReactNode } from 'react'


interface CarouselProps {
    children: ReactNode;
}

function Carousel({children}:CarouselProps) {
  return (
    <div className={styles.Carousel}>{children}</div>
  )
}

export default Carousel