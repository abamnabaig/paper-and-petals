
const API_URL = import.meta.env.VITE_API_URL

export async function fetchProducts() {
  const response = await fetch(`${API_URL}/products`)

  if (!response.ok) {
    throw new Error('Unable to fetch products from the server.')
  }

  const products = await response.json()

  return products
}
