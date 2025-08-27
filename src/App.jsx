
import { Routes, Route, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import Header from './components/Header.jsx'
import ProductList from './pages/ProductList.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'

export default function App(){
  return (
    <div>
      <Header />
      <main className="container" style={{padding:'16px 0 40px'}}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <footer className="footer">
        Built with React + Vite · Fake Store API
      </footer>
    </div>
  )
}
