import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'

const SECTORS = [
  { id: 'villas', title: 'Villas & Interiors', img: '/images/surfaces/bungalow.jpg', sub: 'Architectural emulsions & waterproofing', color: '#fdd835', bg: '#071126' },
  { id: 'industrial', title: 'Industrial Structures', img: '/images/surfaces/structure.jpg', sub: 'Anti-corrosive primers & heavy-duty coats', color: '#ff8f1a', bg: '#1b1122' },
  { id: 'wood', title: 'Wooden Furniture', img: '/images/surfaces/wood.jpg', sub: 'French polish, sanding sealer & melamine', color: '#4ade80', bg: '#091f18' },
  { id: 'automotive', title: 'Automotive', img: '/images/surfaces/metal.jpg', sub: 'NC thinners, enamels & hammertone', color: '#38bdf8', bg: '#081b2e' },
  { id: 'cleaning', title: 'Cleaning Industries', img: '/images/surfaces/solvent.jpg', sub: 'THIN-OL®, MTO & industrial solvents', color: '#c084fc', bg: '#16112b' },
]

export default function HeroRoom() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % SECTORS.length)
    }, 3500)
    return () => clearInterval(id)
  }, [paused])

  const active = SECTORS[activeIdx]

  return (
    <section className="hero2" style={{ backgroundColor: active.bg, transition: 'background-color 0.9s ease' }}>
      <div className="wrap hero2-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16, flexWrap: 'wrap' }}>
            <a
              href="tel:+918552813000"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 999,
                background: 'rgba(253, 216, 53, 0.14)',
                border: '1px solid rgba(253, 216, 53, 0.45)',
                color: '#fdd835',
                fontSize: '0.84rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Phone size={14} /> For Dealer Enquiries: 85528 13000
            </a>
          </div>

          <h1 className="hero2-h1" style={{ lineHeight: 1.12 }}>
            Every Surface Has a Story.
            <br />
            <em style={{ color: active.color, transition: 'color 0.8s ease' }}>We Engineer Its Finish.</em>
          </h1>
          <p className="hero2-p" style={{ lineHeight: 1.65, maxWidth: 460 }}>
            Complete coating solutions engineered for <strong>5 core industrial &amp; architectural sectors</strong>.
          </p>
          <div className="row">
            <Link
              to="/products"
              className="btn"
              style={{
                background: '#e0b422',
                color: '#050a22',
                borderColor: '#e0b422',
                boxShadow: '0 6px 20px rgba(224, 180, 34, 0.25)',
              }}
            >
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn ghost" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.32)' }}>
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right: 5 Sectors ("Industries We Serve") Showcase */}
        <div className="hero2-room" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              overflow: 'hidden',
              height: 310,
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '100%',
                height: '100%',
                transform: `translate3d(-${activeIdx * 100}%, 0, 0)`,
                transition: 'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1)',
                willChange: 'transform',
              }}
            >
              {SECTORS.map((s) => (
                <img
                  key={s.id}
                  src={s.img}
                  alt={s.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', flexShrink: 0, display: 'block' }}
                />
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 35%, rgba(7,17,38,0.88) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '20px 22px',
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: active.color, transition: 'color 0.8s ease' }}>
                Industries We Serve
              </span>
              <strong style={{ fontSize: '1.35rem', color: '#ffffff', marginTop: 2 }}>{active.title}</strong>
              <span style={{ fontSize: '0.86rem', color: '#cbd5e1', marginTop: 2 }}>{active.sub}</span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: 8,
            }}
          >
            {SECTORS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveIdx(i)
                  setPaused(true)
                }}
                style={{
                  padding: 0,
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: activeIdx === i ? `2px solid ${active.color}` : '1px solid rgba(255,255,255,0.18)',
                  background: '#071126',
                  cursor: 'pointer',
                  textAlign: 'left',
                  opacity: activeIdx === i ? 1 : 0.72,
                  transition: 'all 0.2s ease',
                }}
              >
                <img src={s.img} alt={s.title} style={{ width: '100%', height: 52, objectFit: 'cover', display: 'block' }} />
                <div
                  style={{
                    padding: '5px 6px',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    color: activeIdx === i ? active.color : '#e2e8f0',
                    lineHeight: 1.2,
                  }}
                >
                  {s.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="hero2-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            fill="#f4f7fb"
            d="M0 44C120 8 240 0 360 16c140 20 190 54 340 54s220-44 360-55c130-9 250 12 380 36v29H0z"
          />
        </svg>
      </div>
    </section>
  )
}
