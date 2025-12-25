import { useNavigate } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import styles from './Home.module.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <Button 
          variant="primary" 
          size="lg" 
          className={styles.orderButton}
          onClick={() => navigate('/menu')}
        >
          Order
        </Button>
      </div>
    </div>
  )
}

export default Home
