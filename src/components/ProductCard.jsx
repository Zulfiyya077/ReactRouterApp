import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'

function ProductCard({ product }) {
  return (
    <Link to={`/menu/${product.id}`} style={{ textDecoration: 'none' }}>
      <Card className="h-100">
        <Card.Img variant="top" src={product.thumbnail} style={{ height: '200px', objectFit: 'cover' }} />
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Text className="text-primary fw-bold">${product.price}</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  )
}

export default ProductCard
