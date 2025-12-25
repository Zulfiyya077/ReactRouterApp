import { Container } from 'react-bootstrap'
import styles from './About.module.css'

function Products() {
  return (
    <div>
      <h2 className={styles.heading}>About Products</h2>
      <p className={styles.text}>
        Our products are carefully selected to provide the best quality and value for our customers.
      </p>
      <img 
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" 
        alt="Products" 
        className={styles.image}
      />
    </div>
  )
}

export default Products

