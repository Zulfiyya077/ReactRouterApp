import { Container } from 'react-bootstrap'
import styles from './About.module.css'

function Company() {
  return (
    <div>
      <h2 className={styles.heading}>About Company</h2>
      <p className={styles.text}>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero minima qui porro.
      </p>
      <img 
        src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200" 
        alt="Company" 
        className={styles.image}
      />
    </div>
  )
}

export default Company

