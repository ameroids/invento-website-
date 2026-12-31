import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Product } from '../data/products'
import { catName } from '../data/categories'
import { useCart } from '../context/CartContext'
import { waLink, productMessage } from '../utils/whatsapp'

export const Img = ({ p, big }: { p: Product; big?: boolean }) => {
  const images =
    p.gallery && p.gallery.length > 1
      ? p.gallery
      : [p.image || `/images/${p.category}.jpg`]
  const [idx, setIdx] = useState(0)
  const hasCarousel = images.length > 1

  const prev = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIdx((i) => (i - 1 + images.length) % images.length)
  }

  const next = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIdx((i) => (i + 1) % images.length)
  }

  const goTo = (e: React.MouseEvent, i: number) => {
    e.preventDefault()
    e.stopPropagation()
    setIdx(i)
  }

  return (
    <div className="card-img-wrap">
      {p.badge && (
        <span
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            zIndex: 2,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #fb8c00 0%, #e53935 100%)',
            color: '#ffffff',
            fontSize: '0.68rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            boxShadow: '0 4px 12px rgba(229, 57, 53, 0.28)',
          }}
        >
          {p.badge}
        </span>
      )}
      <img
        src={images[idx]}
        alt={`${p.name}${hasCarousel ? ` - view ${idx + 1}` : ''}`}
        loading="lazy"
        className={big ? 'pimg big' : 'pimg'}
      />
      {hasCarousel && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            style={{
              position: 'absolute',
              left: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid rgba(12, 29, 66, 0.14)',
              background: 'rgba(255, 255, 255, 0.92)',
              color: '#0c1d42',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(12, 29, 66, 0.12)',
              padding: 0,
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            style={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid rgba(12, 29, 66, 0.14)',
              background: 'rgba(255, 255, 255, 0.92)',
              color: '#0c1d42',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(12, 29, 66, 0.12)',
              padding: 0,
            }}
          >
            <ChevronRight size={16} />
          </button>
          <div
            style={{
              position: 'absolute',
              bottom: 8,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 6,
            }}
          >
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => goTo(e, i)}
                aria-label={`View image ${i + 1}`}
                style={{
                  width: idx === i ? 16 : 7,
                  height: 7,
                  borderRadius: 99,
                  border: 'none',
                  background: idx === i ? '#0c1d42' : 'rgba(12, 29, 66, 0.25)',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function ProductCard({ p }: { p: Product }) {
  const { items, add, setQty } = useCart()
  const needsChoice = !!(p.variants?.length || p.packSizes?.length)
  const itemKey = `${p.id}||`
  const inCart = items.find((i) => i.key === itemKey)

  return (
    <article className="card anim-up">
      <Link to={`/products/${p.slug}`}>
        <Img p={p} />
      </Link>
      <div className="cbody">
        <span className="tag">
          {catName(p.category)}
          {p.verified ? '' : ' · to be confirmed'}
        </span>
        <h3>{p.name}</h3>
        {p.price != null && <p className="price">₹{p.price}</p>}
        <div className="row" style={{ alignItems: 'center' }}>
          <Link to={`/products/${p.slug}`} className="btn ghost">
            View Details
          </Link>
          {needsChoice ? (
            <Link to={`/products/${p.slug}`} className="btn dark">
              Choose options
            </Link>
          ) : inCart ? (
            <div className="stepper" aria-label={`Quantity for ${p.name}`}>
              <button
                type="button"
                onClick={() => setQty(itemKey, inCart.quantity - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{inCart.quantity}</span>
              <button
                type="button"
                onClick={() => setQty(itemKey, inCart.quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn dark"
              onClick={() => add(p.id, 1)}
            >
              Add to Cart
            </button>
          )}
          <a
            href={waLink(productMessage(p))}
            target="_blank"
            rel="noreferrer"
            className="btn ghost"
            aria-label={`WhatsApp enquiry for ${p.name}`}
            title="Enquire on WhatsApp"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
