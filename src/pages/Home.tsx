import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories, SITE } from '../data/categories'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import HeroRoom from '../components/HeroRoom'
import ThinolShowcase from '../components/ThinolShowcase'
import ShadeStudio from '../components/ShadeStudio'
import ProductUniverse from '../components/ProductUniverse'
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

const FEATURED_SLUGS = [
  'mto-thinner',
  'maroti-a1-2000',
  'thinol-green',
  'maroti-sk-800',
  'bombay-pu-thinner',
  'shine-ol-nc-thinner',
  'stripp-now-paint-remover',
  'a1-super-coat-french-polish',
  'apple-infinity-melamine',
  'apple-infinity-universal-primer',
  'apple-infinity-enamel',
  'apple-silvero-aluminium',
  'apple-infinity-enamel-gold',
  'apple-infinity-hammertone',
  'quick-dry-industrial-paints',
  'apple-acrylic-cement-primer',
  'tara-shine-luxury-emulsion',
  'apple-ignite-distemper',
  'apple-cool-plus',
  'apple-damptite',
  'apple-ignite-wall-putty',
]

export default function Home() {
  document.title = 'INVENTO Coats | Engineered for what’s next'
  useScrollEffects()

  return (
    <>
      <HeroRoom />

      <ThinolShowcase />

      <ShadeStudio />

      <PaintCalculator />

      <PaintDrip toDark />

      <ProductUniverse />

      <PaintDrip />

      <section className="wrap sec" data-reveal>
        <h2>Featured products</h2>
        <div className="grid">
          {FEATURED_SLUGS.map((slug) => products.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))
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
