import { Link } from 'react-router-dom'
import { Plus, Minus, MessageCircle } from 'lucide-react'
import { Product } from '../data/products'
import { catName } from '../data/categories'
import { useCart } from '../context/CartContext'
import { waLink, productMessage } from '../utils/whatsapp'

export const Img = ({ p, big }: { p: Product; big?: boolean }) => {
  const src = p.image || `/images/${p.category}.jpg`
  return (
    <div className="card-img-wrap">
      <img
        src={src}
        alt={p.name}
        loading="lazy"
        className={big ? 'pimg big' : 'pimg'}
      />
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
        <p>{p.description}</p>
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
