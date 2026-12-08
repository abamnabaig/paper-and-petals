import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../config'

export function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString('en-PK')}`
}

// Single source of truth for cart maths, used by the navbar, cart and checkout.
export function getCartTotals(items) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD
  const delivery = subtotal === 0 || qualifiesForFreeDelivery ? 0 : DELIVERY_FEE

  return {
    count,
    subtotal,
    delivery,
    total: subtotal + delivery,
    amountToFreeDelivery:
      delivery > 0 ? FREE_DELIVERY_THRESHOLD - subtotal : 0
  }
}
