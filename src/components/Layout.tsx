import { ReactNode, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, MessageCircle, Paintbrush } from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartDrawer from './CartDrawer'
import { SITE, categories } from '../data/categories'
import { waLink, generalMessage } from '../utils/whatsapp'

const nav: [string, string][] = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products', 'Products'],
  ['/manufacturing', 'Manufacturing'],
  ['/contact', 'Contact'],
]

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [ftVisible, setFtVisible] = useState(false)
  const ftRef = useRef<HTMLElement>(null)
  const { units, toast, openDrawer } = useCart()
  const loc = useLocation()

  useEffect(() => {
    const el = ftRef.current
    if (!el) return
    setFtVisible(false)
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFtVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [loc.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [loc.pathname])

  return (
    <>
      <div className="spectrum-bar" aria-hidden="true" />
      <header className="nav">
        <Link to="/" className="logo">
          <img src="/invento-logo.jpg" alt="INVENTO logo" className="logo-img" />
          <span>INVENTO</span>
        </Link>
        <nav className={open ? 'links open' : 'links'} aria-label="Main">
          {nav.map(([to, l]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {l}
            </NavLink>
          ))}
          <Link to="/products" className="btn-paint-nav">
            <Paintbrush size={15} />
            <span>Explore Products</span>
          </Link>
        </nav>
        <div className="navr">
          <button type="button" onClick={openDrawer} className="cartbtn" aria-label={`Cart, ${units} items`}>
            <ShoppingBag size={18} />
            <b>{units}</b>
          </button>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {true && (
          <svg className="nav-drip" viewBox="0 0 1440 18" preserveAspectRatio="none" aria-hidden="true">
            <path
              fill="rgba(7, 17, 38, 0.94)"
              d="M0,0 L1440,0 L1440,6 C1380,6 1350,18 1310,18 C1270,18 1250,4 1190,4 C1120,4 1090,15 1040,15 C990,15 960,5 880,5 C800,5 770,17 720,17 C670,17 640,4 560,4 C480,4 440,16 390,16 C340,16 310,5 230,5 C150,5 120,16 70,16 C30,16 15,6 0,6 Z"
            />
          </svg>
        )}
      </header>

      <main>{children}</main>
      <CartDrawer />

      <a
        className="fab"
        href={waLink(generalMessage())}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>

      <footer ref={ftRef} className="ft-wrap">
        <div className="ft-line">
          <div className={`ft-drips${ftVisible ? ' ft-drips-go' : ''}`} aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => {
              const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#00acc1', '#1e88e5', '#8e24aa']
              return (
                <i
                  key={i}
                  style={{
                    left: `${3 + i * 6}%`,
                    '--w': `${7 + (i % 4) * 2}px`,
                    '--h': `${14 + ((i * 11) % 30)}px`,
                    '--d': `${0.2 + (i % 5) * 0.2}s`,
                    '--c': cols[i % cols.length],
                  } as React.CSSProperties}
                />
              )
            })}
          </div>
        </div>

        <div className="ft-main">
          <div className="ft-brand">
            <div className="logo">
              <img src="/invento-logo.jpg" alt="INVENTO logo" className="logo-img" />
              <span>INVENTO</span>
            </div>
            <h4>{SITE.tagline}</h4>
          </div>

          <div className="ft-col">
            <h5>Explore</h5>
            {nav.map(([to, l]) => (
              <Link key={to} to={to}>
                {l}
              </Link>
            ))}
          </div>

          <div className="ft-col">
            <h5>Products</h5>
            {categories.map((c) => (
              <Link key={c.id} to={`/products?cat=${c.id}`}>
                {c.name}
              </Link>
            ))}
          </div>

          <div className="ft-col ft-ct">
            <h5>Contact</h5>
            <div className="ft-row"><span>📍</span><div>{SITE.address}</div></div>
            <div className="ft-row"><span>✉️</span><div><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></div>
            <div className="ft-row"><span>💬</span><div><a href={waLink(generalMessage())} target="_blank" rel="noreferrer">{SITE.whatsappDisplay}</a></div></div>
          </div>
        </div>

        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} <b>INVENTO Coats</b>. All rights reserved.</span>
          <span>
            Crafted by{' '}
            <a
              href={`https://wa.me/917223861653?text=${encodeURIComponent(
                'Hello Ameroids Tech Studio, I was redirected from the Invento Paint website. Can we talk?'
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <b>Ameroids Tech Studio</b>
            </a>
          </span>
        </div>
      </footer>
    </>
  )
}
