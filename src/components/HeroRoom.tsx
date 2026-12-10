import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const SHADES = [
  { name: 'Crimson Red', code: 'INV-101', hex: '#e53935' },
  { name: 'Solar Orange', code: 'INV-214', hex: '#fb8c00' },
  { name: 'Sunburst Gold', code: 'INV-322', hex: '#fdd835' },
  { name: 'Emerald Green', code: 'INV-430', hex: '#43a047' },
  { name: 'Spectrum Cyan', code: 'INV-518', hex: '#00acc1' },
  { name: 'Royal Blue', code: 'INV-627', hex: '#1e88e5' },
  { name: 'Deep Violet', code: 'INV-735', hex: '#8e24aa' },
]

export default function HeroRoom() {
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(0)
  const [wiping, setWiping] = useState(false)
  const [paused, setPaused] = useState(false)

  const pick = (idx: number) => {
    if (idx === cur) return
    setPrev(cur)
    setCur(idx)
    setWiping(true)
  }

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', SHADES[cur].hex)
  }, [cur])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setPrev((p) => cur)
      setCur((c) => {
        const next = (c + 1) % SHADES.length
        setPrev(c)
        setWiping(true)
        return next
      })
    }, 3400)
    return () => clearInterval(id)
  }, [paused, cur])

  const active = SHADES[cur]
  const previous = SHADES[prev]

  return (
    <section className="hero2">
      <div className="wrap hero2-grid">
        <div>
          <span className="hero2-tag">
            <b />
            Inventing Tomorrow, Today!
          </span>
          <h1 className="hero2-h1">
            Colour that
            <br />
            lives on
            <br />
            <em>your walls.</em>
          </h1>
          <p className="hero2-lead">
            Pick a shade from the INVENTO spectrum and watch the room transform.
            Performance-driven coatings, engineered to protect surfaces and
            bring spaces to life.
          </p>
          <div className="row" style={{ marginTop: 28 }}>
            <Link to="/products" className="btn hero2-btn-p">
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn line">
              Discover INVENTO
            </Link>
          </div>
        </div>

        <div className="hero2-stage">
          <div className="hero2-room">
            <img
              src="/images/hero-room.jpg"
              alt="Modern living room with INVENTO wall paint"
              className="hero2-photo"
            />
            <div
              className="hero2-tint"
              style={{ background: previous.hex }}
            />
            {wiping ? (
              <div
                key={cur}
                className="hero2-tint hero2-wipe-tint"
                style={{ background: active.hex }}
                onAnimationEnd={() => setWiping(false)}
              />
            ) : (
              <div
                className="hero2-tint"
                style={{ background: active.hex }}
              />
            )}

            <div className="hero2-shade">
              <b>{active.name}</b>
              <span>{active.code}</span>
            </div>
          </div>

          <div className="hero2-dots">
            <small>Try a shade</small>
            {SHADES.map((s, i) => (
              <button
                key={s.code}
                type="button"
                className={`hero2-dot ${i === cur ? 'on' : ''}`}
                style={{ background: s.hex }}
                aria-label={`${s.name} (${s.code})`}
                onClick={() => {
                  setPaused(true)
                  pick(i)
                }}
              />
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
