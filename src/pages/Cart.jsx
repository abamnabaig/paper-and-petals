import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from '../redux/cartSlice'

import ProductImage from '../components/ProductImage'
import QuantityStepper from '../components/QuantityStepper'
import StateMessage from '../components/StateMessage'
import { formatPrice, getCartTotals } from '../utils/format'

function Cart() {
  const dispatch = useDispatch()

  const items = useSelector((state) => state.cart.items)
  const { subtotal, delivery, total, amountToFreeDelivery } = getCartTotals(items)

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Your shopping cart</h1>
      </div>

      {items.length === 0 ? (
        <StateMessage
          title="Your cart is currently empty"
          action={
            <Link to="/shop" className="btn btn-primary">
              Continue shopping
            </Link>
          }
        >
          Explore our collection and find something lovely.
        </StateMessage>
      ) : (
        <div className="cart-layout">
          <ul className="cart-lines">
            {items.map((item) => (
              <li key={item.id} className="cart-line">
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  className="cart-line-image"
                  width={88}
                  height={88}
                />

                <div className="cart-line-main">
                  <h2>{item.name}</h2>
                  <p className="cart-line-price">{formatPrice(item.price)}</p>

                  <QuantityStepper
                    value={item.quantity}
                    label={item.name}
                    onDecrease={() => dispatch(decreaseQuantity(item.id))}
                    onIncrease={() => dispatch(increaseQuantity(item.id))}
                  />
                </div>

                <div className="cart-line-side">
                  <strong>{formatPrice(item.price * item.quantity)}</strong>

                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <aside className="summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order summary</h2>

            <dl>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd>
              </div>
              <div className="summary-total">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            {amountToFreeDelivery > 0 && (
              <p className="summary-hint">
                Add {formatPrice(amountToFreeDelivery)} more for free delivery.
              </p>
            )}

            <Link to="/checkout" className="btn btn-primary btn-block">
              Proceed to checkout
            </Link>

            <Link to="/shop" className="text-link summary-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Cart
