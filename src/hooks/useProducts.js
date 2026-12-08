import { useCallback, useEffect, useState } from 'react'
import { fetchProducts } from '../services/products'
export default function useProducts() {
  const [state, setState] = useState({ status: 'loading', products: [] })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    fetchProducts()
      .then((products) => {
        if (!cancelled) setState({ status: 'ready', products })
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', products: [] })
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => {
    setState({ status: 'loading', products: [] })
    setAttempt((current) => current + 1)
  }, [])

  return { ...state, reload }
}
