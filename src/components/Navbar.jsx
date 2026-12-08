import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { getCartTotals } from '../utils/format'

function Navbar() {
  const items = useSelector((state) => state.cart.items)
  const { count } = getCartTotals(items)

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          Paper &amp; Petals
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/shop">Shop</NavLink>

          <NavLink to="/cart" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
            Cart ({count})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
