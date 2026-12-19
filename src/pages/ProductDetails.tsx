import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Download, ShieldAlert, CheckCircle2, Layers, Wrench } from 'lucide-react'
import { products, Product } from '../data/products'
import { catName, SITE } from '../data/categories'
import { Img } from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { waLink, productMessage } from '../utils/whatsapp'

function downloadDataSheet(p: Product, kind: 'TDS' | 'SDS') {
  const lines = [
    `${SITE.brand} (${SITE.maker}) — ${kind === 'TDS' ? 'TECHNICAL DATA SHEET (TDS)' : 'SAFETY DATA SHEET (SDS)'}`,
    `================================================================`,
    `Product: ${p.name}`,
    p.productCode ? `Product Code: ${p.productCode}` : '',
    `Category: ${catName(p.category)}${p.type ? ` (${p.type})` : ''}`,
    ``,
    `Description:`,
    p.description,
    ``,
    p.packSizes?.length ? `Available Pack Sizes: ${p.packSizes.join(', ')}` : '',
    p.variants?.length ? `Available Variants / Shades: ${p.variants.join(', ')}` : '',
    p.compatibleSurfaces?.length ? `Compatible Surfaces: ${p.compatibleSurfaces.join(', ')}` : '',
    ``,
    p.applications?.length ? `Applications:\n${p.applications.map((a) => `- ${a}`).join('\n')}` : '',
    ``,
    p.usage ? `Usage Instructions:\n${p.usage}` : '',
    ``,
    p.specifications
      ? `Technical Specifications:\n${Object.entries(p.specifications)
          .map(([k, v]) => `- ${k}: ${v}`)
          .join('\n')}`
      : '',
    ``,
    kind === 'SDS' || p.safetyInfo ? `Safety Information:\n${p.safetyInfo ?? 'Use in well-ventilated areas. Keep out of reach of children.'}` : '',
    ``,
    `Manufacturer: ${SITE.maker} | ${SITE.address}`,
    `Customer Care / WhatsApp: ${SITE.whatsappDisplay} | Email: ${SITE.email}`,
  ]
    .filter(Boolean)
    .join('\n')

  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${p.slug}-${kind}.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function ProductDetails() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug)
  const { add } = useCart()
  const [variant, setVariant] = useState('')
  const [pack, setPack] = useState('')
  const [qty, setQty] = useState(1)

  if (!p) {
    return (
      <div className="wrap sec">
        <h1 className="h1s">Product not found</h1>
        <Link to="/products" className="btn dark">
          Back to products
        </Link>
      </div>
    )
  }

  document.title = `${p.name} | INVENTO Coats`
  const needV = !!p.variants?.length && !variant
  const needP = !!p.packSizes?.length && !pack

  return (
    <div className="wrap sec detail">
      <Img p={p} big />
      <div>
        <span className="tag">
          {catName(p.category)}
          {p.type ? ` · ${p.type}` : ''}
        </span>
        <h1 className="h1s">{p.name}</h1>
        <p className="lead">{p.description}</p>

        {p.variants?.length ? (
          <label>
            Variant / Shade
            <select value={variant} onChange={(e) => setVariant(e.target.value)}>
              <option value="">Select variant / shade</option>
              {p.variants.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ) : null}

        {p.packSizes?.length ? (
          <label>
            Pack size
            <select value={pack} onChange={(e) => setPack(e.target.value)}>
              <option value="">Select pack size</option>
              {p.packSizes.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ) : null}

        {p.price != null && <p className="price">₹{p.price}</p>}

        <div className="qty">
          <button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>
            −
          </button>
          <span>{qty}</span>
          <button aria-label="Increase" onClick={() => setQty(qty + 1)}>
            +
          </button>
        </div>

        <div className="row">
          <button
            className="btn dark"
            disabled={needV || needP}
            onClick={() => add(p.id, qty, variant || undefined, pack || undefined)}
          >
            Add to Cart
          </button>
          <a
            className="btn ghost"
            href={waLink(
              `${productMessage(p)}${variant ? ` · Variant: ${variant}` : ''}${pack ? ` · Pack size: ${pack}` : ''}`
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp enquiry
          </a>
        </div>
        {(needV || needP) && <p className="mut">Choose the options above to add this product.</p>}

        {(p.tdsAvailable || p.sdsAvailable) && (
          <div className="row" style={{ marginTop: 18, gap: 10 }}>
            {p.tdsAvailable && (
              <button type="button" className="btn ghost" onClick={() => downloadDataSheet(p, 'TDS')}>
                <Download size={15} /> Download TDS
              </button>
            )}
            {p.sdsAvailable && (
              <button type="button" className="btn ghost" onClick={() => downloadDataSheet(p, 'SDS')}>
                <Download size={15} /> Download SDS
              </button>
            )}
          </div>
        )}

        {p.applications?.length ? (
          <div style={{ marginTop: 24 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.05rem', marginBottom: 8 }}>
              <CheckCircle2 size={17} /> Applications
            </h3>
            <ul style={{ paddingLeft: 18, margin: 0, lineHeight: 1.7 }}>
              {p.applications.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {p.compatibleSurfaces?.length ? (
          <div style={{ marginTop: 18 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.05rem', marginBottom: 8 }}>
              <Layers size={17} /> Compatible Surfaces
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {p.compatibleSurfaces.map((s) => (
                <span key={s} className="tag" style={{ margin: 0 }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {p.usage ? (
          <div style={{ marginTop: 18 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.05rem', marginBottom: 6 }}>
              <Wrench size={17} /> Usage Instructions
            </h3>
            <p style={{ margin: 0, lineHeight: 1.6 }}>{p.usage}</p>
          </div>
        ) : null}

        {p.specifications ? (
          <div style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Technical Specifications</h3>
            <dl>
              {Object.entries(p.specifications).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {p.safetyInfo ? (
          <div
            style={{
              marginTop: 20,
              padding: '12px 14px',
              borderRadius: 10,
              background: 'rgba(234, 88, 12, 0.08)',
              border: '1px solid rgba(234, 88, 12, 0.25)',
            }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.98rem', margin: '0 0 4px' }}>
              <ShieldAlert size={16} /> Safety Information
            </h3>
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>{p.safetyInfo}</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
