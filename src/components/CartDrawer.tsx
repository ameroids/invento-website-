import { Link } from 'react-router-dom'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

export default function CartDrawer() {
  const { items, units, drawerOpen, closeDrawer, setQty, remove } = useCart()

  if (!drawerOpen) return null

  return (
    <div className="drawer-backdrop" onClick={closeDrawer} role="dialog" aria-modal="true" aria-label="Your Cart">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} />
            <h3>Your Selection ({units})</h3>
          </div>
          <button className="drawer-close" onClick={closeDrawer} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>Your selection is empty.</p>
              <Link to="/products" className="btn spectrum" onClick={closeDrawer}>
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="drawer-list">
              {items.map((item) => {
                const prod = products.find((p) => p.id === item.productId)
                if (!prod) return null
                const img = prod.image || `/images/${prod.category}.jpg`
                return (
                  <li key={item.key} className="drawer-item">
                    <img src={img} alt={prod.name} className="drawer-thumb" />
                    <div className="drawer-info">
                      <b>{prod.name}</b>
                      {(item.variant || item.packSize) && (
                        <small>{[item.variant, item.packSize].filter(Boolean).join(' · ')}</small>
                      )}
                      <div className="stepper" style={{ marginTop: 8 }}>
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="drawer-del"
                      onClick={() => remove(item.key)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-foot">
            <Link to="/cart" className="btn spectrum big" style={{ margin: 0 }} onClick={closeDrawer}>
              Proceed to Enquiry / Cart <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </aside>
    </div>
  )
}
