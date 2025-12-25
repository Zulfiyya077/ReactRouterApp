import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import styles from './Contact.module.css'

function Contact() {
  return (
    <div className={styles.container}>
      <Container>
        <Row className="g-4">
          <Col md={6}>
            <div className={styles.imageContainer}>
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c292021e?w=800&q=80" 
                alt="Contact" 
                className={styles.image}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80'
                }}
              />
            </div>
          </Col>
          <Col md={6}>
            <div className={styles.formContainer}>
              <h1 className={styles.title}>Contact Us</h1>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label className={styles.label}>FullName</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter Your FullName..." 
                    className={styles.input}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label className={styles.label}>Email</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="Enter Your Email..." 
                    className={styles.input}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label className={styles.label}>Message</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={5} 
                    placeholder="Enter Your Message..." 
                    className={styles.input}
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">
                  Send Message
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact
