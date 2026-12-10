import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories, SITE } from '../data/categories'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import HeroRoom from '../components/HeroRoom'
import ShadeStudio from '../components/ShadeStudio'
import PaintCalculator from '../components/PaintCalculator'
import { useScrollEffects } from '../utils/useScrollEffects'
import { waLink, generalMessage } from '../utils/whatsapp'

const PaintDrip = ({ toDark = false }: { toDark?: boolean }) => (
  <div className={`paint-drip-wrap ${toDark ? 'to-dark' : ''}`} aria-hidden="true">
    <svg
      className="paint-drip-svg"
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
    >
      <path
        d="M0,0 C240,54 480,54 720,24 C960,-6 1200,48 1440,14 L1440,54 L0,54 Z"
        fill={toDark ? '#071126' : '#f4f7fb'}
      />
    </svg>
  </div>
)

export default function Home() {
  document.title = 'INVENTO Coats | Engineered for what’s next'
  useScrollEffects()

  return (
    <>
      <HeroRoom />

      <section className="wrap sec" data-reveal>
        <h2>
          BEYOND COLOUR.
          <br />
          BUILT FOR PERFORMANCE.
        </h2>
        <p className="lead">
          INVENTO is a performance-focused paints and coatings brand made by{' '}
          {SITE.maker}. We work on manufacturing discipline, innovation,
          reliability and a dealer-first approach to distribution.
        </p>
      </section>

      <ShadeStudio />

      <PaintCalculator />

      <PaintDrip toDark />

      <section className="dark sec">
        <div className="wrap" data-reveal>
          <h2>Product universe</h2>
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.id} to={`/products?cat=${c.id}`} className="cat">
                <span>{c.name}</span>
                <small>
                  {products.filter((p) => p.category === c.id).length} listings →
                </small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PaintDrip />

      <section className="wrap sec" data-reveal>
        <h2>Featured products</h2>
        <div className="grid">
          {products
            .filter((p) => p.featured)
            .map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
        </div>
      </section>

      <PaintDrip toDark />

      <section className="dark sec">
        <div className="wrap" data-reveal>
          <h2>LET’S BUILD SOMETHING THAT LASTS.</h2>
          <p className="lead">
            Dealers, distributors, industrial buyers and bulk purchasers: talk to
            our team directly.
          </p>
          <div className="row">
            <a
              className="btn spectrum"
              href={waLink(
                generalMessage(
                  'I am interested in a business partnership with INVENTO.'
                )
              )}
              target="_blank"
              rel="noreferrer"
            >
              Enquire on WhatsApp <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
