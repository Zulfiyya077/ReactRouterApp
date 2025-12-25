import { Outlet, NavLink } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import styles from './About.module.css'

function About() {
  return (
    <div className={styles.container}>
      <Container>
        <div className={styles.banner}></div>
        <div className={styles.nav}>
          <NavLink 
            to="/about/company" 
            className={({ isActive }) => 
              isActive ? `${styles.navLink} active` : styles.navLink
            }
          >
            About Company
          </NavLink>
          <NavLink 
            to="/about/products" 
            className={({ isActive }) => 
              isActive ? `${styles.navLink} active` : styles.navLink
            }
          >
            About Products
          </NavLink>
        </div>
        <div className={styles.content}>
          <Outlet />
        </div>
      </Container>
    </div>
  )
}

export default About
