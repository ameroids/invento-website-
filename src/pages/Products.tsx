import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { products, pendingCategories } from '../data/products'
import { categories, catName } from '../data/categories'
import { waLink } from '../utils/whatsapp'
import ProductCard from '../components/ProductCard'
const THINOL_VARIANTS = [
  {
    id: 'volume-additor',
    label: 'THIN-OL Volume Additor',
    badge: 'Pro-Line Series · ICM+',
    desc: 'Engineered with ICM+ technology and Gloss Enhancer™ for superior spreadability, uniform finish, and safer handling.',
    specs: ['1L Pack', 'Gloss Enhancer™', 'No Flash Point'],
  },
  {
    id: 'thinol-green',
    label: 'THIN-OL GREEN',
    badge: 'Eco-Smart · 900 ml',
    desc: 'Low-odour, high-purity thinner formulated for smooth viscosity control and fast, streak-free drying.',
    specs: ['900 ml Pack', 'Low VOC', 'Fast Drying'],
  },
  {
    id: 'mto',
    label: 'MTO Thinner',
    badge: 'Industrial Grade',
    desc: 'Mineral Turpentine Oil for heavy-duty enamel dilution, brush cleaning, and surface degreasing.',
    specs: ['1L / 5L / 20L', 'Enamel Compatible', 'High Solvency'],
  },
]

export default function Products() {
  document.title = 'Products | INVENTO Coats'
  const [sp, setSp] = useSearchParams(); const cat = sp.get('cat') ?? 'all'
  const [q, setQ] = useState(''); const [sort, setSort] = useState('featured'); const [type, setType] = useState('all')
  const [thinolIdx, setThinolIdx] = useState(0)
  const activeThinol = THINOL_VARIANTS[thinolIdx]
  const types = useMemo(() => Array.from(new Set(products.map(p => p.type).filter(Boolean))) as string[], [])
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    let r = products.filter(p => (cat === 'all' || p.category === cat) && (type === 'all' || p.type === type) &&
      (!s || [p.name, catName(p.category), p.productCode, p.type].some(v => v?.toLowerCase().includes(s))))
    if (sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name))
    else r = [...r].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    return r
  }, [q, cat, sort, type])
  return <div className="wrap sec"><h1 className="h1s">ENGINEERED COATINGS. BUILT FOR EVERY SURFACE.</h1>
    <p className="lead">From architectural emulsions and wood finishes to high-purity thinners — explore the complete INVENTO range.</p>

    <div className="prod-hero-thinol">
      <span className="pht-watermark" aria-hidden="true">THIN-OL</span>
      <div className="pht-copy">
        <div className="pht-tabs" role="tablist" aria-label="THIN-OL variants">
          {THINOL_VARIANTS.map((v, i) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={thinolIdx === i}
              className={thinolIdx === i ? 'on' : ''}
              onClick={() => setThinolIdx(i)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <span className="pht-badge"><i /> {activeThinol.badge}</span>
        <h2>{activeThinol.label}</h2>
        <p>{activeThinol.desc}</p>
        <div className="pht-specs">
          {activeThinol.specs.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <div className="row" style={{ marginTop: 20 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setSp({ cat: 'thinners' })}
          >
            View Thinner Range <ArrowRight size={16} />
          </button>
          <a
            className="btn btn-ghost"
            href={waLink(`Hello INVENTO, I would like to enquire about ${activeThinol.label}.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> Enquire on WhatsApp
          </a>
        </div>
      </div>
      <div className="pht-visual">
        <div className="pht-glow" aria-hidden="true" />
        <img src="/images/thinol-bottle.png" alt={activeThinol.label} />
        <div className="pht-pedestal" aria-hidden="true" />
      </div>
    </div>

    <div className="layout"><aside className="side">
      <input type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={e => setQ(e.target.value)}/>
      <h4>Category</h4><div className="chips"><button className={cat === 'all' ? 'on' : ''} onClick={() => setSp({})}>All</button>
        {categories.map(c => <button key={c.id} className={cat === c.id ? 'on' : ''} onClick={() => setSp({ cat: c.id })}>{c.name}</button>)}</div>
      <h4>Product type</h4><select value={type} onChange={e => setType(e.target.value)} aria-label="Product type"><option value="all">All types</option>{types.map(t => <option key={t}>{t}</option>)}</select>
      <h4>Sort</h4><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort"><option value="featured">Featured</option><option value="az">Alphabetical</option></select></aside>
      <div>{list.length ? <div className="grid">{list.map(p => <ProductCard key={p.id} p={p}/>)}</div>
        : <p className="empty">No products match. Clear the search or choose another category.</p>}
        <p className="mut">Also in the range, listings coming soon: {pendingCategories.join(', ')}.</p></div></div></div>
}
