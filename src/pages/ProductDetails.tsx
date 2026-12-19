import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { catName } from '../data/categories'
import { Img } from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { waLink, productMessage } from '../utils/whatsapp'
export default function ProductDetails() {
  const { slug } = useParams(); const p = products.find(x => x.slug === slug); const { add } = useCart()
  const [variant, setVariant] = useState(''); const [pack, setPack] = useState(''); const [qty, setQty] = useState(1)
  if (!p) return <div className="wrap sec"><h1 className="h1s">Product not found</h1><Link to="/products" className="btn dark">Back to products</Link></div>
  document.title = `${p.name} | INVENTO Coats`
  const needV = !!p.variants?.length && !variant, needP = !!p.packSizes?.length && !pack
  return <div className="wrap sec detail"><Img p={p} big/>
    <div><span className="tag">{catName(p.category)}</span><h1 className="h1s">{p.name}</h1><p className="lead">{p.description}</p>
      {p.verified ? null : <p className="mut">This product line is awaiting confirmation from the INVENTO team. Send an enquiry to check availability.</p>}
      {p.specifications ? <dl>{Object.entries(p.specifications).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> : <p>Contact us for product specifications.</p>}
      {p.variants?.length ? <label>Variant<select value={variant} onChange={e => setVariant(e.target.value)}><option value="">Select variant</option>{p.variants.map(v => <option key={v}>{v}</option>)}</select></label> : null}
      {p.packSizes?.length ? <label>Pack size<select value={pack} onChange={e => setPack(e.target.value)}><option value="">Select pack size</option>{p.packSizes.map(v => <option key={v}>{v}</option>)}</select></label> : null}
      {p.price != null && <p className="price">₹{p.price}</p>}
      <div className="qty"><button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button aria-label="Increase" onClick={() => setQty(qty + 1)}>+</button></div>
      <div className="row"><button className="btn dark" disabled={needV || needP} onClick={() => add(p.id, qty, variant || undefined, pack || undefined)}>Add to Cart</button>
        <a className="btn ghost" href={waLink(`${productMessage(p)}${variant ? ` · Variant: ${variant}` : ''}${pack ? ` · Pack size: ${pack}` : ''}`)} target="_blank" rel="noreferrer">WhatsApp enquiry</a></div>
      {(needV || needP) && <p className="mut">Choose the options above to add this product.</p>}</div></div>
}
