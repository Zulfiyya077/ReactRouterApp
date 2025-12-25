import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './layout/Navigation'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Menu from './pages/Menu'
import ProductDetail from './pages/ProductDetail'
import Company from './pages/Company'
import Products from './pages/Products'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route index element={<Company />} />
          <Route path="company" element={<Company />} />
          <Route path="products" element={<Products />} />
        </Route>
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
