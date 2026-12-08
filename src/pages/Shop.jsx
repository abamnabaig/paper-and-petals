import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'

import ProductCard from '../components/ProductCard'
import StateMessage from '../components/StateMessage'
import useProducts from '../hooks/useProducts'
import { CATEGORIES } from '../data/products'

// "Saved" shows the products the shopper has hearted.
const FILTERS = ['All', ...CATEGORIES, 'Saved']

function ProductSkeletons() {
  return (
    <div className="product-grid" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, index) => (
        <div className="skeleton-card" key={index}>
          <div className="skeleton skeleton-image" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      ))}
    </div>
  )
}

function Shop() {
  const { products, status, reload } = useProducts()
  const savedIds = useSelector((state) => state.wishlist.ids)

  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')

  // The category lives in the URL so the home page tiles can link straight to it.
  const requestedCategory = searchParams.get('category')
  const category = FILTERS.includes(requestedCategory) ? requestedCategory : 'All'

  const setCategory = (next) => {
    setSearchParams(next === 'All' ? {} : { category: next }, { replace: true })
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
  }

  const query = search.trim().toLowerCase()

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(query)

    const matchesCategory =
      category === 'All' ||
      (category === 'Saved'
        ? savedIds.includes(product.id)
        : product.category === category)

    return matchesSearch && matchesCategory
  })

  const showingSavedOnly = category === 'Saved' && query === ''

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Our cute collection</h1>
        <p>Everything you need to make your desk a happy place.</p>
      </div>

      {status === 'loading' && <ProductSkeletons />}

      {status === 'error' && (
        <StateMessage
          isError
          title="We couldn’t load the collection"
          action={
            <button type="button" className="btn btn-primary" onClick={reload}>
              Try again
            </button>
          }
        >
          Check your connection and try again.
        </StateMessage>
      )}

      {status === 'ready' && (
        <>
          <div className="shop-controls">
            <div className="search-field">
              <label htmlFor="shop-search" className="visually-hidden">
                Search products
              </label>
              <input
                id="shop-search"
                type="search"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="shop-search"
              />
            </div>

            <div className="category-list" role="group" aria-label="Filter by category">
              {FILTERS.map((item) => (
                <button
                  type="button"
                  key={item}
                  className="chip"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                  {item === 'Saved' && savedIds.length > 0 && ` (${savedIds.length})`}
                </button>
              ))}
            </div>
          </div>

          <p className="result-count" aria-live="polite">
            {filteredProducts.length === products.length
              ? `${products.length} products`
              : `${filteredProducts.length} of ${products.length} products`}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <StateMessage
              title={showingSavedOnly ? 'Nothing saved yet' : 'No products found'}
              action={
                <button type="button" className="btn btn-soft" onClick={clearFilters}>
                  {showingSavedOnly ? 'Browse all products' : 'Clear search and filters'}
                </button>
              }
            >
              {showingSavedOnly
                ? 'Tap the heart on any product to keep it here.'
                : 'Try a different search or category.'}
            </StateMessage>
          )}
        </>
      )}
    </div>
  )
}

export default Shop
