import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">Take Ownership</Link>
      <nav>
        <NavLink to="/" end>Store</NavLink>
      </nav>
    </header>
  )
}
