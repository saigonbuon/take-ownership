import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import AdminOrders from './pages/AdminOrders'
import AdminOverview from './pages/AdminOverview'
import AdminProducts from './pages/AdminProducts'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Home from './pages/Home'
import OrderLookup from './pages/OrderLookup'
import ProductPage from './pages/Product'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:code" element={<Confirmation />} />
          <Route path="/orders" element={<OrderLookup />} />
          <Route path="/admin" element={<AdminOverview />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <footer>
        <a href="/images/CREDITS.md">Photo credits</a>
      </footer>
    </>
  )
}
