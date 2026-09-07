import { GiHamburgerMenu } from 'react-icons/gi'
import { IoMdSearch } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <div className={styles.navcontainer}>
      <GiHamburgerMenu className={styles.hamburger} />
      <img src="/LearnyLogo2.png" alt="logo" className={styles.logoimg}/>
      <div className={styles.navright}>
      <IoMdSearch className={styles.icSearch} />
      <IoCartOutline className={styles.icCart}/>
      </div>
    </div>
  )
}

export default Navbar