import { Link } from 'react-router-dom'
import { categories, SITE } from '../data/categories'
import { products } from '../data/products'

const PLANET_COLORS: Record<string, { bg: string; glow: string }> = {
  thinners: { bg: 'linear-gradient(135deg, #ffb347, #ff6f00)', glow: 'rgba(255, 140, 0, 0.45)' },
  paints: { bg: 'linear-gradient(135deg, #4fc3f7, #1e88e5)', glow: 'rgba(30, 136, 229, 0.45)' },
  primers: { bg: 'linear-gradient(135deg, #ef5350, #c62828)', glow: 'rgba(229, 57, 53, 0.45)' },
  putty: { bg: 'linear-gradient(135deg, #b0bec5, #607d8b)', glow: 'rgba(144, 164, 174, 0.4)' },
  wood: { bg: 'linear-gradient(135deg, #d4a373, #8d5524)', glow: 'rgba(212, 163, 115, 0.45)' },
  protection: { bg: 'linear-gradient(135deg, #26c6da, #00838f)', glow: 'rgba(0, 172, 193, 0.45)' },
  adhesives: { bg: 'linear-gradient(135deg, #ab47bc, #6a1b9a)', glow: 'rgba(171, 71, 188, 0.45)' },
}

export default function ProductUniverse() {
  return (
    <section
      className="dark sec"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(60% 70% at 18% 50%, rgba(255, 167, 38, 0.16), transparent 65%), radial-gradient(50% 60% at 85% 30%, rgba(30, 136, 229, 0.12), transparent 70%), #050b1c',
      }}
    >
      <style>{`
        .pu-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 36px; align-items: center; }
        .pu-sun-wrap { position: relative; height: 440px; display: flex; align-items: center; justify-content: center; }
        .pu-sun {
          position: relative; z-index: 3;
          width: 152px; height: 152px; border-radius: 50%;
          background: radial-gradient(circle at 32% 30%, #fffde7 0%, #fff59d 18%, #fdd835 42%, #fb8c00 78%, #e65100 100%);
          box-shadow:
            0 0 35px rgba(255, 235, 59, 0.75),
            0 0 80px rgba(253, 216, 53, 0.5),
            0 0 140px rgba(251, 140, 0, 0.35),
            inset -10px -10px 24px rgba(191, 54, 12, 0.45),
            inset 6px 6px 18px rgba(255, 255, 255, 0.65);
          display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
          color: #071126; animation: puPulse 4s ease-in-out infinite;
        }
        .pu-sun::before {
          content: ""; position: absolute; inset: -18px; border-radius: 50%; z-index: -1;
          background: conic-gradient(from 0deg, transparent 0%, rgba(253,216,53,0.28) 12%, transparent 25%, rgba(255,167,38,0.22) 45%, transparent 60%, rgba(253,216,53,0.28) 80%, transparent 100%);
          filter: blur(8px);
          animation: puSpin 18s linear infinite;
        }
        .pu-sun::after {
          content: ""; position: absolute; inset: -34px; border-radius: 50%; z-index: -2;
          background: radial-gradient(circle, rgba(253, 216, 53, 0.25) 0%, rgba(251, 140, 0, 0.08) 55%, transparent 75%);
          animation: puPulse 4s ease-in-out infinite reverse;
        }
        .pu-orbit {
          position: absolute; border-radius: 50%;
          border: 1px dashed rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 0 18px rgba(255, 255, 255, 0.02);
          animation: puSpin var(--dur, 24s) linear infinite;
          will-change: transform;
          pointer-events: none;
        }
        .pu-sun-wrap:hover .pu-orbit { animation-play-state: paused; }
        .pu-orbit-planet {
          position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
          width: 26px; height: 26px; border-radius: 50%;
          pointer-events: auto; cursor: pointer;
          box-shadow: inset -4px -4px 8px rgba(0,0,0,0.35), inset 3px 3px 6px rgba(255,255,255,0.4);
          transition: transform 0.2s ease;
        }
        .pu-orbit-planet:hover { transform: translateX(-50%) scale(1.35); }
        .pu-planets { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .pu-planet {
          display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 18px;
          background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12);
          text-decoration: none; color: #f4f7fb; transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
        }
        .pu-planet:hover {
          transform: translateY(-3px);
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(253, 216, 53, 0.45);
        }
        .pu-orb {
          width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0; position: relative;
          box-shadow: inset -6px -6px 12px rgba(0, 0, 0, 0.35), inset 4px 4px 8px rgba(255, 255, 255, 0.35);
          transition: transform 0.25s ease;
        }
        .pu-planet:hover .pu-orb { transform: scale(1.12) rotate(8deg); }
        .pu-stars {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            radial-gradient(1.5px 1.5px at 12% 22%, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 28% 78%, rgba(253,216,53,0.55), transparent),
            radial-gradient(1.5px 1.5px at 45% 15%, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 66% 84%, rgba(144,202,249,0.6), transparent),
            radial-gradient(1.5px 1.5px at 82% 28%, rgba(255,255,255,0.55), transparent),
            radial-gradient(1px 1px at 92% 65%, rgba(253,216,53,0.5), transparent);
        }
        @keyframes puPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
        @keyframes puSpin { to { transform: rotate(360deg); } }
        @media (max-width: 860px) {
          .pu-grid { grid-template-columns: 1fr; }
          .pu-sun-wrap { height: 380px; }
          .pu-sun { width: 124px; height: 124px; }
          .pu-orbit-ring { width: 230px; height: 230px; }
        }
        @media (max-width: 540px) {
          .pu-planets { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="pu-stars" aria-hidden="true" />
      <div className="wrap" data-reveal>
        <div className="pu-grid">
          {/* Left: INVENTO Sun with Orbiting Category Planets */}
          <div className="pu-sun-wrap">
            {categories.map((c, idx) => {
              const size = 216 + idx * 32
              const dur = 16 + idx * 5
              const theme = PLANET_COLORS[c.id] ?? { bg: '#4fc3f7', glow: 'rgba(79,195,247,0.45)' }
              return (
                <div
                  key={c.id}
                  className="pu-orbit"
                  style={{
                    width: size,
                    height: size,
                    '--dur': `${dur}s`,
                    animationDelay: `${-idx * 2.7}s`,
                  } as React.CSSProperties}
                >
                  <Link
                    to={`/products?cat=${c.id}`}
                    title={c.name}
                    aria-label={c.name}
                    className="pu-orbit-planet"
                    style={{ background: theme.bg, boxShadow: `0 0 14px ${theme.glow}` }}
                  />
                </div>
              )
            })}
            <div className="pu-sun" style={{ padding: '0 10px' }}>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {SITE.maker}
              </span>
              <strong style={{ fontSize: '1.55rem', lineHeight: 1.05, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                INVENTO
              </strong>
              <span style={{ fontSize: '0.72rem', fontWeight: 600, marginTop: 2 }}>Universe</span>
            </div>
          </div>

          {/* Right: Product Categories as Orbiting Elements */}
          <div>
            <h2 style={{ marginBottom: 18 }}>Product universe</h2>
            <div className="pu-planets">
              {categories.map((c) => {
                const count = products.filter((p) => p.category === c.id).length
                const theme = PLANET_COLORS[c.id] ?? { bg: 'linear-gradient(135deg, #90caf9, #1e88e5)', glow: 'rgba(30,136,229,0.4)' }
                return (
                  <Link key={c.id} to={`/products?cat=${c.id}`} className="pu-planet">
                    <span
                      className="pu-orb"
                      style={{ background: theme.bg, boxShadow: `0 0 18px ${theme.glow}` }}
                      aria-hidden="true"
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.25 }}>{c.name}</div>
                      <small style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{count} listings →</small>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
