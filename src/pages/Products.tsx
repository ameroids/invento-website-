import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, pendingCategories } from '../data/products'
import { categories, catName } from '../data/categories'
import ProductCard from '../components/ProductCard'
export default function Products() {
  document.title = 'Products | INVENTO Coats'
  const [sp, setSp] = useSearchParams(); const cat = sp.get('cat') ?? 'all'
  const [q, setQ] = useState(''); const [sort, setSort] = useState('featured'); const [type, setType] = useState('all')
  const types = useMemo(() => Array.from(new Set(products.map(p => p.type).filter(Boolean))) as string[], [])
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    let r = products.filter(p => (cat === 'all' || p.category === cat) && (type === 'all' || p.type === type) &&
      (!s || [p.name, catName(p.category), p.productCode, p.type].some(v => v?.toLowerCase().includes(s))))
    if (sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name))
    else r = [...r].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    return r
  }, [q, cat, sort, type])
  return <div className="wrap sec"><h1 className="h1s">EXPLORE THE INVENTO COLLECTION.</h1>
    <p className="lead">Discover coating, paint and surface solutions developed for diverse applications.</p>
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
