import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Paintbrush, Sparkles, MessageCircle } from 'lucide-react'
import { waLink } from '../utils/whatsapp'

interface Shade {
  name: string
  code: string
  hex: string
  mood: string
  product: string
  slug: string
}

const SHADES: Shade[] = [
  {
    name: 'Midnight Navy',
    code: 'IN-101',
    hex: '#0c1d42',
    mood: 'Architectural depth & bold modern exteriors',
    product: 'TARA SHINE Luxury Emulsion',
    slug: 'tara-shine-luxury-emulsion',
  },
  {
    name: 'Terracotta Warm',
    code: 'IN-204',
    hex: '#c85a32',
    mood: 'Earthy warmth for bungalows & facades',
    product: 'APPLE Exterior Emulsion',
    slug: 'apple-exterior-emulsion',
  },
  {
    name: 'Emerald Leaf',
    code: 'IN-312',
    hex: '#1f6f50',
    mood: 'Biophilic calm with weather-shield durability',
    product: 'APPLE INFINITY Enamel',
    slug: 'apple-infinity-enamel',
  },
  {
    name: 'Solar Ochre',
    code: 'IN-408',
    hex: '#d98a1e',
    mood: 'Sunlit energy & rich wood/metal accents',
    product: 'A-1 Super Coat French Polish',
    slug: 'a1-super-coat-french-polish',
  },
  {
    name: 'Arctic Mist',
    code: 'IN-502',
    hex: '#dbe5f0',
    mood: 'Crisp heat-reflective brightness for roofs & walls',
    product: 'APPLE COOL PLUS',
    slug: 'apple-cool-plus',
  },
  {
    name: 'Cobalt Royal',
    code: 'IN-615',
    hex: '#1e5bb8',
    mood: 'Industrial-grade protection & vibrant finish',
    product: 'THIN-OL® ICM+',
    slug: 'thin-ol-icm-plus',
  },
]

const SURFACES = [
  { id: 'bungalow', label: 'Bungalow', img: '/images/surfaces/bungalow.jpg' },
  { id: 'wood', label: 'Wooden Furniture', img: '/images/surfaces/wood.jpg' },
  { id: 'metal', label: 'Industrial Metal', img: '/images/surfaces/metal.jpg' },
  { id: 'structure', label: 'Industrial Structure', img: '/images/surfaces/structure.jpg' },
  { id: 'solvent', label: 'Solvent Storage & Handling', img: '/images/surfaces/solvent.jpg' },
] as const

type SurfaceId = (typeof SURFACES)[number]['id']

const FINISHES = ['Matte', 'Silk Sheen', 'High Gloss'] as const

export default function ShadeStudio() {
  const [active, setActive] = useState<Shade>(SHADES[0])
  const [surface, setSurface] = useState<SurfaceId>('bungalow')
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>('Silk Sheen')
  const [split, setSplit] = useState(58)

  const activeSurface = SURFACES.find((s) => s.id === surface) ?? SURFACES[0]
  const activeSurfaceLabel = activeSurface.label

  return (
    <section className="shade-studio sec">
      <div className="wrap">
        <div className="studio-head" data-reveal>
          <h2>TEST INVENTO SHADES LIVE.</h2>
          <p className="lead">
            Pick a shade or product and watch it transform any wall, wooden, or metal surface.
          </p>
        </div>

        <div className="studio-grid" data-reveal>
          {/* Live Before / After Split-Comparison Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              className={`studio-preview finish-${finish.toLowerCase().replace(' ', '-')}`}
              style={{
                backgroundColor: '#0b1428',
                color: '#ffffff',
                position: 'relative',
                overflow: 'hidden',
                minHeight: 320,
                borderRadius: 20,
              }}
            >
              {/* BEFORE: Uncoated / Raw Surface */}
              <img
                src={activeSurface.img}
                alt={`${activeSurfaceLabel} before coating`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  pointerEvents: 'none',
                }}
              />

              {/* AFTER: Same Photo with Coated Color & Finish */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `inset(0 0 0 ${split}%)`,
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={activeSurface.img}
                  alt={`${activeSurfaceLabel} coated with ${active.name}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: active.hex,
                    mixBlendMode: 'multiply',
                    opacity: finish === 'High Gloss' ? 0.85 : finish === 'Silk Sheen' ? 0.75 : 0.65,
                    transition: 'background-color 0.25s ease, opacity 0.25s ease',
                  }}
                />
              </div>

              {/* Split Divider Line & Handle */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${split}%`,
                  width: 2,
                  background: '#ffffff',
                  boxShadow: '0 0 12px rgba(0,0,0,0.45)',
                  pointerEvents: 'none',
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: '#ffffff',
                    color: '#071126',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
                  }}
                >
                  ↔
                </div>
              </div>

              {/* Range Slider for Desktop Drag & Mobile Touch Swipe */}
              <input
                type="range"
                min={5}
                max={95}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Drag to compare before and after coating"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'ew-resize',
                  touchAction: 'none',
                  zIndex: 4,
                  margin: 0,
                }}
              />

              {/* Before / After Badges */}
              <span
                style={{
                  position: 'absolute',
                  top: 14,
                  left: 14,
                  zIndex: 2,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(7,17,38,0.68)',
                  color: '#e2e8f0',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Before
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  zIndex: 2,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(7,17,38,0.68)',
                  color: '#fdd835',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                After · {active.name}
              </span>

              <div className="studio-sheen" aria-hidden="true" />
            </div>

            {/* Clean Info & 2 CTA Buttons Below the Photo */}
            <div
              className="studio-info"
              style={{
                background: '#0b1428',
                color: '#ffffff',
                borderRadius: 18,
                padding: '20px 22px',
              }}
            >
              <span className="studio-code">
                {active.code} · {activeSurfaceLabel} · {finish}
              </span>
              <h3 style={{ margin: '4px 0 6px' }}>{active.name}</h3>
              <p style={{ margin: 0, color: '#cbd5e1' }}>{active.mood}</p>
              <div className="row" style={{ marginTop: 14, gap: 10, flexWrap: 'wrap' }}>
                <Link to={`/products/${active.slug}`} className="btn spectrum">
                  <Sparkles size={15} /> Explore {active.product}
                </Link>
                <a
                  href={waLink(
                    `Hello INVENTO Coats, I'd like to enquire about ${active.product} (${active.name} - ${active.code}) for ${activeSurfaceLabel}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn ghost"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.35)',
                  }}
                >
                  <MessageCircle size={15} /> Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Surface, Swatch & Finish Controls */}
          <div className="studio-controls" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <h4 style={{ marginBottom: 10 }}>1. Choose Surface</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SURFACES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSurface(s.id)}
                    style={{
                      padding: '6px 13px',
                      borderRadius: 999,
                      border: surface === s.id ? '1px solid #0c1d42' : '1px solid rgba(12,29,66,0.16)',
                      background: surface === s.id ? '#0c1d42' : '#ffffff',
                      color: surface === s.id ? '#ffffff' : '#0c1d42',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 10 }}>2. Choose Shade / Product</h4>
              <div className="swatch-grid">
                {SHADES.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    className={`swatch-btn ${active.code === s.code ? 'active' : ''}`}
                    onClick={() => setActive(s)}
                    aria-label={`${s.name} ${s.code}`}
                  >
                    <span className="swatch-dot" style={{ backgroundColor: s.hex }} />
                    <span className="swatch-meta">
                      <strong>{s.name}</strong>
                      <small>{s.code}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 10 }}>3. Select Finish</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    style={{
                      padding: '6px 13px',
                      borderRadius: 999,
                      border: finish === f ? '1px solid #0c1d42' : '1px solid rgba(12,29,66,0.16)',
                      background: finish === f ? '#0c1d42' : '#ffffff',
                      color: finish === f ? '#ffffff' : '#0c1d42',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
