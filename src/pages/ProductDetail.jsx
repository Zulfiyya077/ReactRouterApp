import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Row, Col, Button, Spinner, Alert, Badge } from 'react-bootstrap'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Error: {error}</Alert>
      </Container>
    )
  }

  if (!product) {
    return (
      <Container className="py-5">
        <Alert variant="warning">Product not found</Alert>
      </Container>
    )
  }

  return (
    <Container className="py-5">
      <Link to="/menu" className="btn btn-secondary mb-3">
        ← Back to Menu
      </Link>
      <Row>
        <Col md={6}>
          <img 
            src={product.thumbnail} 
            alt={product.title} 
            className="img-fluid rounded"
          />
        </Col>
        <Col md={6}>
          <div className="bg-dark text-white p-4 rounded">
            <h1 className="text-white">{product.title}</h1>
            <p className="text-white-50">Brand: {product.brand}</p>
            <p className="text-white-50">Category: {product.category}</p>
            <p className="text-white-50">Rating: {product.rating} ⭐ | Stock: {product.stock}</p>
            <h3 className="text-white mb-3">${product.price}</h3>
            {product.discountPercentage > 0 && (
              <Badge bg="success" className="mb-3">
                {product.discountPercentage}% OFF
              </Badge>
            )}
            <p className="text-white">{product.description}</p>
            <Button variant="primary" size="lg">Add to Cart</Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductDetail
