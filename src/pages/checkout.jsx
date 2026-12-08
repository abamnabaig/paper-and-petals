
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { clearCart } from '../redux/cartSlice'
import StateMessage from '../components/StateMessage'
import { formatPrice, getCartTotals } from '../utils/format'
import { createOrder } from '../services/orders'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(customer) {
  const errors = {}

  if (!customer.name.trim()) {
    errors.name = 'Enter your full name.'
  }

  if (!EMAIL_PATTERN.test(customer.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!customer.address.trim()) {
    errors.address = 'Enter your delivery address.'
  }

  return errors
}

function Checkout() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)

  const { count, subtotal, delivery, total } = getCartTotals(items)

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: ''
  })

  const [errors, setErrors] = useState({})
  const [placedOrder, setPlacedOrder] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setCustomer({
      ...customer,
      [name]: value
    })

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: undefined
      })
    }

    if (submitError) {
      setSubmitError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const found = validate(customer)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]

    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus()
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      // Save the order through the backend API
      const order = await createOrder(customer, items)

      // Show confirmation only after successful database save
      setPlacedOrder(order)

      // Clear the cart after successful order placement
      dispatch(clearCart())

    } catch (error) {
      setSubmitError(
        error.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  // Order confirmation screen
  if (placedOrder) {
    return (
      <div className="container page narrow">
        <div className="order-banner" role="status">
          <h1>
            Thank you, {placedOrder.customer.name.trim().split(' ')[0]}
          </h1>

          <p>
            Your order is placed. Order reference{' '}
            <strong>{placedOrder.reference}</strong>
          </p>
        </div>

        <ul className="order-lines">
          {placedOrder.items.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}

          <li>
            <span>Delivery</span>
            <span>
              {placedOrder.delivery === 0
                ? 'Free'
                : formatPrice(placedOrder.delivery)}
            </span>
          </li>

          <li className="order-lines-total">
            <span>Total</span>
            <span>{formatPrice(placedOrder.total)}</span>
          </li>
        </ul>

        <p className="order-address">
          Delivering to
          <br />
          {placedOrder.customer.address}
        </p>

        <Link to="/shop" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    )
  }

  // Empty cart screen
  if (items.length === 0) {
    return (
      <div className="container page">
        <StateMessage
          title="Your cart is empty"
          action={
            <Link to="/shop" className="btn btn-primary">
              Browse the collection
            </Link>
          }
        >
          Please add products before checkout.
        </StateMessage>
      </div>
    )
  }

  // Checkout form
  return (
    <div className="container page">
      <div className="page-head">
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="cart-layout">
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Delivery details"
        >
          <div className="field">
            <label htmlFor="checkout-name">Full name</label>

            <input
              id="checkout-name"
              type="text"
              name="name"
              autoComplete="name"
              value={customer.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? 'checkout-name-error' : undefined
              }
            />

            {errors.name && (
              <p id="checkout-name-error" className="field-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="checkout-email">Email address</label>

            <input
              id="checkout-email"
              type="email"
              name="email"
              autoComplete="email"
              value={customer.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'checkout-email-error' : undefined
              }
            />

            {errors.email && (
              <p id="checkout-email-error" className="field-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="checkout-address">Delivery address</label>

            <textarea
              id="checkout-address"
              name="address"
              rows={4}
              autoComplete="street-address"
              value={customer.address}
              onChange={handleChange}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={
                errors.address ? 'checkout-address-error' : undefined
              }
            />

            {errors.address && (
              <p id="checkout-address-error" className="field-error">
                {errors.address}
              </p>
            )}
          </div>

          {submitError && (
            <p className="field-error" role="alert">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Placing order...' : 'Place order'}
          </button>
        </form>

        <aside className="summary" aria-labelledby="checkout-summary-title">
          <h2 id="checkout-summary-title">Order summary</h2>

          <ul className="summary-items">
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl>
            <div>
              <dt>Items</dt>
              <dd>{count}</dd>
            </div>

            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>

            <div>
              <dt>Delivery</dt>
              <dd>
                {delivery === 0 ? 'Free' : formatPrice(delivery)}
              </dd>
            </div>

            <div className="summary-total">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link to="/cart" className="text-link summary-link">
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default Checkout
