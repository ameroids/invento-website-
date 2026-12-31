import { ReactNode, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, MessageCircle, Paintbrush } from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartDrawer from './CartDrawer'
import AmbientMusic from './AmbientMusic'
import { SITE, categories } from '../data/categories'
import { waLink, generalMessage } from '../utils/whatsapp'

const nav: [string, string][] = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products', 'Products'],
  ['/manufacturing', 'Manufacturing'],
  ['/knowledge-center', 'Knowledge Center'],
  ['/distribution-network', 'Distribution Network'],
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
          <span className="logo-wrap">
            <img src="/invento-logo.png" alt="INVENTO logo" className="logo-img" />
          </span>
          <span>INVENTO</span>
        </Link>
        <nav className={open ? 'links open' : 'links'} aria-label="Main">
          {nav.map(([to, l]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {l}
            </NavLink>
          ))}
        </nav>
        <div className="navr">
          <button type="button" onClick={openDrawer} className="cartbtn" aria-label={`Cart, ${units} items`}>
            <ShoppingBag size={18} />
            <span>Cart</span>
            <b>{units}</b>
          </button>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {scrolled && (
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
      <AmbientMusic />

      <a
        className="fab"
        href={waLink(generalMessage())}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>

      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background:
            'radial-gradient(50% 80% at 15% 20%, rgba(251,140,0,0.16), transparent 65%), radial-gradient(50% 80% at 85% 80%, rgba(0,172,193,0.16), transparent 65%), linear-gradient(135deg, #061024 0%, #0d1c3d 55%, #162447 100%)',
          color: '#f4f7fb',
          padding: '64px 20px',
          textAlign: 'center',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'linear-gradient(90deg, #ff3d5a, #fb8c00, #fdd835, #39f08c, #00acc1, #1e88e5, #8e24aa)',
          }}
        />
        <div className="wrap" style={{ maxWidth: 740, margin: '0 auto', position: 'relative' }}>
          <span
            style={{
              display: 'inline-block',
              padding: '5px 14px',
              borderRadius: 999,
              background: 'rgba(253,216,53,0.12)',
              border: '1px solid rgba(253,216,53,0.35)',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#fdd835',
              marginBottom: 14,
            }}
          >
            22+ Years of Trust &amp; Quality · {SITE.brand}
          </span>
          <h2 style={{ color: '#ffffff', margin: '0 0 12px', fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>
            Every lasting surface begins with the right coat.
          </h2>
          <p style={{ color: '#cbd5e1', margin: '0 auto 24px', maxWidth: 560, lineHeight: 1.65 }}>
            Need a custom shade, bulk industrial supply, or dealership details from {SITE.maker}? Our team in Amravati is one message away.
          </p>
          <div className="row" style={{ justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a href="tel:+918552813000" className="btn spectrum" style={{ fontWeight: 800 }}>
              Dealer Helpline: 85528 13000
            </a>
            <a
              href={waLink(generalMessage())}
              target="_blank"
              rel="noreferrer"
              className="btn ghost"
              style={{ color: '#fdd835', borderColor: 'rgba(253,216,53,0.45)', background: 'rgba(253,216,53,0.1)' }}
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <Link
              to="/products"
              className="btn ghost"
              style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.08)' }}
            >
              Browse Full Catalog →
            </Link>
          </div>
        </div>
      </section>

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
              <span className="logo-wrap">
            <img src="/invento-logo.png" alt="INVENTO logo" className="logo-img" />
          </span>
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
          <span>
            © {new Date().getFullYear()} <b>INVENTO Coats</b>. All rights reserved. ·{' '}
            <Link to="/privacy-policy">Privacy Policy</Link>
          </span>
          <span>
            Developed by{' '}
            <a
              href="https://ameroids.in"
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
