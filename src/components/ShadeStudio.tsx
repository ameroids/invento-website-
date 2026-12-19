import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Paintbrush, Sparkles } from 'lucide-react'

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
    product: 'INVENTO iPaint Acrylic Emulsion',
    slug: 'tara-shine-luxury-emulsion',
  },
  {
    name: 'Terracotta Warm',
    code: 'IN-204',
    hex: '#c85a32',
    mood: 'Earthy warmth for living spaces & facades',
    product: 'INVENTO CoolPlus Functional Wall Paint',
    slug: 'coolplus-functional-wall-paint',
  },
  {
    name: 'Emerald Leaf',
    code: 'IN-312',
    hex: '#1f6f50',
    mood: 'Biophilic calm with weather-shield durability',
    product: 'INVENTO DP007 Functional Wall Paint',
    slug: 'dp007-functional-wall-paint',
  },
  {
    name: 'Solar Ochre',
    code: 'IN-408',
    hex: '#d98a1e',
    mood: 'Sunlit energy & high-visibility accents',
    product: 'INVENTO iPaint Acrylic Emulsion',
    slug: 'tara-shine-luxury-emulsion',
  },
  {
    name: 'Arctic Mist',
    code: 'IN-502',
    hex: '#dbe5f0',
    mood: 'Crisp heat-reflective brightness for ceilings & walls',
    product: 'INVENTO CoolPlus Functional Wall Paint',
    slug: 'coolplus-functional-wall-paint',
  },
  {
    name: 'Cobalt Royal',
    code: 'IN-615',
    hex: '#1e5bb8',
    mood: 'Vibrant spectrum statement for feature walls',
    product: 'INVENTO DP007 Functional Wall Paint',
    slug: 'dp007-functional-wall-paint',
  },
]

const FINISHES = ['Matte', 'Silk Sheen', 'High Gloss'] as const

export default function ShadeStudio() {
  const [active, setActive] = useState<Shade>(SHADES[0])
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>('Silk Sheen')

  const isLight = active.hex === '#dbe5f0'

  return (
    <section className="shade-studio sec">
      <div className="wrap">
        <div className="studio-head" data-reveal>
          <span className="tag">
            <Paintbrush size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Interactive Shade Studio
          </span>
          <h2>TEST INVENTO SHADES LIVE.</h2>
          <p className="lead">
            Select a signature INVENTO shade and finish to preview how our
            coatings transform architectural surfaces.
          </p>
        </div>

        <div className="studio-grid" data-reveal>
          {/* Live Architectural Wall Preview */}
          <div
            className={`studio-preview finish-${finish.toLowerCase().replace(' ', '-')}`}
            style={{ backgroundColor: active.hex, color: isLight ? '#071126' : '#ffffff' }}
          >
            <div className="studio-sheen" aria-hidden="true" />
            <div className="studio-room-decor" aria-hidden="true">
              <div className="room-frame" />
              <div className="room-plinth" />
            </div>
            <div className="studio-info">
              <span className="studio-code">{active.code} · {finish}</span>
              <h3>{active.name}</h3>
              <p>{active.mood}</p>
              <Link
                to={`/products/${active.slug}`}
                className="btn spectrum"
                style={{ marginTop: 10 }}
              >
                <Sparkles size={15} /> Explore {active.product}
              </Link>
            </div>
          </div>

          {/* Swatch & Finish Controls */}
          <div className="studio-controls">
            <div>
              <h4>1. Choose Shade</h4>
              <div className="swatch-grid">
                {SHADES.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    className={`swatch-btn ${active.code === s.code ? 'on' : ''}`}
                    onClick={() => setActive(s)}
                    aria-label={`${s.name} (${s.code})`}
                  >
                    <span className="swatch-dot" style={{ background: s.hex }} />
                    <span className="swatch-meta">
                      <b>{s.name}</b>
                      <small>{s.code}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <h4>2. Select Finish</h4>
              <div className="chips">
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={finish === f ? 'on' : ''}
                    onClick={() => setFinish(f)}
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
