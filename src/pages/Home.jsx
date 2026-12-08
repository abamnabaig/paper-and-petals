import { Link } from 'react-router-dom'

import notebooksImg from '../assets/categories/category-notebooks.jpg'
import pensImg from '../assets/categories/category-pens.jpg'
import accessoriesImg from '../assets/categories/category-accessories.jpg'

const perks = [
  { title: 'Free delivery', text: 'On orders above Rs. 2000' },
  { title: 'Cute packaging', text: 'Because details matter' },
  { title: 'Premium quality', text: 'Stationery you’ll love' },
  { title: '24/7 support', text: 'We’re here to help' }
]

const categories = [
  {
    name: 'Notebooks',
    image: notebooksImg,
    alt: 'Spiral notebook with a tulip print resting on a pink gingham pad'
  },
  {
    name: 'Pens',
    image: pensImg,
    alt: 'Pastel highlighters lined up beside three floral gel pens'
  },
  {
    name: 'Accessories',
    image: accessoriesImg,
    alt: 'Floral washi tape rolls next to a sheet of bunny and bow stickers'
  }
]

function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <h1>Make every day a little more beautiful</h1>

          <p>Discover stationery that inspires your creativity.</p>

          <Link to="/shop" className="btn btn-primary">
            Explore the collection
          </Link>
        </div>

        <figure className="hero-figure">
          <img
            src="/hero-stationery.png"
            alt="Flat-lay of pastel stationery: a tulip-print notebook, highlighters, gel pens, washi tape, stickers and a gingham pencil case"
            width={736}
            height={736}
            fetchPriority="high"
          />
          <figcaption>A little joy in every page.</figcaption>
        </figure>
      </section>

      <section className="container" aria-label="Why shop with us">
        <ul className="perks">
          {perks.map((perk) => (
            <li key={perk.title}>
              <h2>{perk.title}</h2>
              <p>{perk.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container home-collection">
        <div className="section-head">
          <div>
            <h2>Find your happy place</h2>
            <p>
              Pretty things to make studying, planning and creating a little
              more fun.
            </p>
          </div>

          <Link to="/shop" className="text-link">
            Shop all stationery
          </Link>
        </div>

        <ul className="tiles">
          {categories.map((category) => (
            <li key={category.name}>
              <Link
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="tile"
              >
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span>{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Home
