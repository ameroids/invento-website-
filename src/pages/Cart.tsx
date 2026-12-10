import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products, Customer } from '../data/products'
import { catName } from '../data/categories'
import { Img } from '../components/ProductCard'
import { cartMessage, waLink } from '../utils/whatsapp'
const fields: [keyof Customer, string][] = [['name', 'Customer name'], ['company', 'Company / business name'], ['contact', 'Contact number'], ['city', 'City'], ['state', 'State'], ['location', 'Delivery location']]
export default function CartPage() {
  document.title = 'Your selection | INVENTO Coats'
  const { items, units, setQty, remove, clear } = useCart(); const [c, setC] = useState<Customer>({}); const [err, setErr] = useState('')
  const send = () => {
    if (!items.length) { setErr('Your selection is empty. Add at least one product first.'); return }
    setErr(''); window.open(waLink(cartMessage(items, c)), '_blank', 'noopener') // cart is kept so the customer can return
  }
  return <div className="wrap sec"><h1 className="h1s">YOUR SELECTION.</h1>
    {!items.length ? <p className="empty">Nothing here yet. <Link to="/products">Browse products</Link></p> : <>
      <ul className="lines">{items.map(it => { const p = products.find(x => x.id === it.productId); if (!p) return null
        return <li key={it.key}><Img p={p}/><div><h3>{p.name}</h3><p className="mut">{catName(p.category)}{it.variant ? ` · ${it.variant}` : ''}{it.packSize ? ` · ${it.packSize}` : ''}</p></div>
          <div className="qty"><button aria-label="Decrease" onClick={() => setQty(it.key, it.quantity - 1)}>−</button><span>{it.quantity}</span><button aria-label="Increase" onClick={() => setQty(it.key, it.quantity + 1)}>+</button></div>
          <button className="btn ghost" onClick={() => remove(it.key)}>Remove</button></li> })}</ul>
      <p><b>{items.length}</b> selections · <b>{units}</b> units · Pricing available on enquiry.</p>
      <button className="btn ghost" onClick={clear}>Clear cart</button></>}
    <h2>Your details (optional)</h2><div className="form">{fields.map(([k, l]) => <label key={k}>{l}<input value={c[k] ?? ''} onChange={e => setC({ ...c, [k]: e.target.value })}/></label>)}
      <label className="full">Additional message<textarea rows={3} value={c.message ?? ''} onChange={e => setC({ ...c, message: e.target.value })}/></label></div>
    {err && <p className="err" role="alert">{err}</p>}
    <button className="btn lime big" onClick={send}>SEND ENQUIRY ON WHATSAPP</button>
    <p className="mut">No payment is taken here. The INVENTO team confirms final pricing and availability on WhatsApp.</p></div>
}
