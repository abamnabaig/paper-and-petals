import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Paper &amp; Petals</p>
          <p className="footer-note">
            Stationery for studying, planning and creating.
          </p>
        </div>

        <nav aria-label="Footer" className="footer-links">
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Cart</Link>
        </nav>

        <p className="footer-copy">© {currentYear} Paper &amp; Petals</p>
      </div>
    </footer>
  )
}

export default Footer
