import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router keeps the old scroll position on navigation. Reset it when the
// page changes (but not when only the shop filter in the URL changes).
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
