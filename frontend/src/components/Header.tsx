import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../cart'
import { cartCount } from '../cartLines'

export default function Header() {
  const { lines } = useCart()
  return (
    <header className="header">
      <Link to="/" className="logo">Take Ownership</Link>
      <nav>
        <NavLink to="/" end>Store</NavLink>
        <NavLink to="/cart">Cart<span className="count" data-testid="cart-count">{cartCount(lines)}</span></NavLink>
        <NavLink to="/orders">My orders</NavLink>
        <NavLink to="/admin" end>Overview</NavLink>
        <NavLink to="/admin/products">Admin products</NavLink>
        <NavLink to="/admin/orders">Admin orders</NavLink>
      </nav>
    </header>
  )
}
