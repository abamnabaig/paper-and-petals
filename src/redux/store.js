import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import wishlistReducer from './wishlistSlice'

const STORAGE_KEY = 'paper-and-petals:v1'

const isValidCartItem = (item) =>
  item &&
  Number.isInteger(item.id) &&
  typeof item.name === 'string' &&
  typeof item.price === 'number' &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))

    return {
      cart: {
        items: Array.isArray(saved?.cart?.items)
          ? saved.cart.items.filter(isValidCartItem)
          : []
      },
      wishlist: {
        ids: Array.isArray(saved?.wishlist?.ids)
          ? saved.wishlist.ids.filter(Number.isInteger)
          : []
      }
    }
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer
  },
  preloadedState: loadState()
})

store.subscribe(() => {
  try {
    const { cart, wishlist } = store.getState()
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }))
  } catch {
   
  }
})
