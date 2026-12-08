import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { toggleWishlist } from '../redux/wishlistSlice'
import { formatPrice } from '../utils/format'
import ProductImage from './ProductImage'

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const saved = useSelector((state) => state.wishlist.ids.includes(product.id))

  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleAdd = () => {
    dispatch(addToCart(product))
    setJustAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setJustAdded(false), 1600)
  }

  return (
    <article className="product-card">
      <div className="product-media">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="product-image"
          width={600}
          height={600}
        />

        <button
          type="button"
          className="heart-btn"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          onClick={() => dispatch(toggleWishlist(product.id))}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>

          <button
            type="button"
            className={justAdded ? 'btn btn-soft btn-added' : 'btn btn-soft'}
            onClick={handleAdd}
          >
            {justAdded ? 'Added' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
