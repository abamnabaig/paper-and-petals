import { useState } from 'react'

// Product photos are hosted externally, so a failed load is a real case.
// Show a quiet placeholder instead of a broken-image icon.
function ProductImage({ src, alt, className, width, height }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${className} img-fallback`} role="img" aria-label={alt}>
        Photo unavailable
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

export default ProductImage
