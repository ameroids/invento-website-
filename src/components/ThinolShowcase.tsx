import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SITE } from '../data/categories'
import { waLink } from '../utils/whatsapp'

const MARQUEE_WORDS = ['Volume Additor', 'Gloss Enhancer™', 'ICM+ Formula', 'No Flash Point', 'Pro-Line Series']

export default function ThinolShowcase() {
  const scRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const sc = scRef.current
    if (!sc) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const u1 = sc.querySelector('#th-u1') as SVGElement | null
    const u2 = sc.querySelector('#th-u2') as SVGElement | null
    const lq = sc.querySelector('#th-lq') as SVGElement | null
    const lqs = sc.querySelector('#th-lqs') as SVGElement | null
    const glr = sc.querySelector('#th-glr') as SVGElement | null
    const sp = sc.querySelector('#th-sp') as SVGElement | null

    let px = 0
    let py = 0
    let cx = 0
    let cy = 0
    let sl = 0
    let raf = 0
    const t0 = performance.now()

    const onMove = (e: PointerEvent) => {
      const r = sc.getBoundingClientRect()
      px = ((e.clientX - r.left) / r.width - 0.5) * 2
      py = ((e.clientY - r.top) / r.height - 0.5) * 2
    }
    const onLeave = () => {
      px = 0
      py = 0
    }

    sc.addEventListener('pointermove', onMove)
    sc.addEventListener('pointerleave', onLeave)

    const eob = (p: number) => {
      const c1 = 1.70158
      const c3 = c1 + 1
      return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2)
    }

    const frame = (now: number) => {
      const t = reduce ? 3 : (now - t0) / 1000
      const p = Math.min(1, t / 1.2)
      const yy = -110 * (1 - eob(p)) + (reduce ? 0 : Math.sin(t * 1.3) * 5)
      cx += (px - cx) * 0.07
      cy += (py - cy) * 0.07
      sl += (-cx - sl) * 0.045
      const a = cx * 3
      const sx = 1 - Math.abs(cx) * 0.035
      const T = `translate(270 ${(60 + yy).toFixed(1)}) translate(110 540) rotate(${a.toFixed(2)}) scale(${sx.toFixed(3)} 1) translate(-110 -540)`
      if (u1 && u2) {
        u1.setAttribute('transform', T)
        u2.setAttribute('transform', T)
        u1.style.opacity = String(Math.min(1, p * 4))
        u2.style.opacity = String(Math.min(1, p * 4))
      }

      const L = 150
      const sy = Math.tan(sl * 0.28)
      const ys: [number, number][] = []
      for (let x = 0; x <= 220; x += 10) {
        const y =
          L +
          Math.sin(x * 0.045 + t * 2.1) * (2.4 + Math.abs(cx - sl) * 7) +
          sy * (x - 110) * 0.55 +
          Math.sin(x * 0.09 - t * 1.5) * 1.3
        ys.push([x, y])
      }
      const top = 'M' + ys.map((q) => `${q[0]} ${q[1].toFixed(1)}`).join('L')
      lq?.setAttribute('d', `${top}L220 560L0 560Z`)
      lqs?.setAttribute('d', top)
      if (glr) {
        glr.setAttribute('cx', (110 + cx * 72).toFixed(1))
        glr.setAttribute('transform', `rotate(${-10 + cx * 8} 110 240)`)
      }
      sp?.setAttribute('transform', `translate(${(-cx * 10).toFixed(1)} ${(-cy * 6).toFixed(1)})`)

      if (!reduce) raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      sc.removeEventListener('pointermove', onMove)
      sc.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const sparkles = Array.from({ length: 30 }, (_, i) => ({
    x: 60 + ((i * 149) % 640),
    y: 40 + ((i * 83) % 560),
    r: 0.8 + (i % 4) * 0.5,
    fill: i % 3 ? '#fff' : '#fdd835',
    d: ((i * 0.37) % 3.4).toFixed(2),
  }))

  const bubbles = Array.from({ length: 7 }, (_, i) => ({
    cx: 40 + i * 23,
    r: 1.6 + (i % 3),
    d: i * 0.6,
  }))

  return (
    <section className="th-sec">
      <style>{`
        .th-sec { position: relative; overflow: hidden; background: radial-gradient(60% 50% at 75% 45%, rgba(20,120,200,.28), transparent 70%), radial-gradient(45% 40% at 5% 100%, rgba(255,140,30,.2), transparent 70%), linear-gradient(180deg, #040920, #081646); color: #f4f5fb; }
        .th-hero { max-width: 1260px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.15fr; align-items: center; gap: 16px; padding: 72px clamp(20px,5vw,48px) 36px; }
        .th-eyebrow { font-size: 14px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #ff8f1a; display: flex; align-items: center; gap: 12px; }
        .th-eyebrow::before { content: ""; width: 40px; height: 2px; background: #ff8f1a; }
        .th-hero h2 { font: 700 clamp(40px, 5.2vw, 76px)/.95 'Cormorant Garamond', Georgia, serif; letter-spacing: -.01em; margin: 20px 0 0; color: #f4f5fb; }
        .th-hero h2 span { display: block; background: linear-gradient(90deg, #fdd835, #ff8f1a 55%, #ff3d4f); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .th-lead { margin: 22px 0 0; max-width: 520px; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.7; color: #c9cfec; }
        .th-cta { display: inline-flex; align-items: center; gap: 12px; margin-top: 30px; font: 700 16px 'DM Sans', sans-serif; color: #050a22; background: #fdd835; border: 2px solid #fdd835; border-radius: 99px; padding: 15px 30px; text-decoration: none; transition: transform .2s, box-shadow .2s; }
        .th-cta:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(253,216,53,.3); }
        .th-stage { justify-self: center; width: min(100%, 720px); }
        .th-stage svg { width: 100%; height: auto; display: block; overflow: visible; }
        .th-ring { stroke-dasharray: 1; stroke-dashoffset: 1; animation: th-draw 1.6s ease .2s forwards; }
        .th-spin { transform-origin: 380px 360px; animation: th-spin 40s linear infinite; }
        @keyframes th-spin { to { transform: rotate(360deg); } }
        @keyframes th-draw { to { stroke-dashoffset: 0; } }
        .th-ld { fill: none; stroke: #fdd835; stroke-width: 1.6; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: th-draw 1s ease forwards; animation-delay: calc(1s + var(--i)*.2s); transition: stroke-width .2s; }
        .th-co { opacity: 0; animation: th-fi .6s ease forwards, th-float 3.6s ease-in-out infinite; animation-delay: calc(1.4s + var(--i)*.2s), calc(2s + var(--i)*.45s); cursor: default; }
        @keyframes th-fi { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes th-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        .th-co rect { fill: #fff; transition: fill .2s; }
        .th-co text { font: 700 17px 'DM Sans', sans-serif; fill: #0b1240; }
        .th-co:hover rect { fill: #fdd835; }
        .th-co:hover .th-ld { stroke-width: 3.4; }
        .th-dot { fill: #fdd835; }
        .th-ping { fill: none; stroke: #fdd835; stroke-width: 1.5; animation: th-ping 2.2s ease-out infinite; animation-delay: calc(var(--i)*.4s); }
        @keyframes th-ping { 0% { r: 5; opacity: .9; } 100% { r: 20; opacity: 0; } }
        .th-tw { animation: th-tw 3.4s ease-in-out infinite; animation-delay: calc(var(--d)*1s); }
        @keyframes th-tw { 0%,100% { opacity: .1; } 50% { opacity: .9; } }
        .th-bub { animation: th-bub 4s ease-in infinite; animation-delay: calc(var(--d)*1s); opacity: 0; }
        @keyframes th-bub { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: .8; } 100% { transform: translateY(-95px); opacity: 0; } }
        .th-strip { border-top: 1px solid rgba(255,255,255,.12); padding: 14px 0; overflow: hidden; white-space: nowrap; background: #030718; }
        .th-strip div { display: inline-block; animation: th-slide 40s linear infinite; }
        .th-strip span { font: 600 13px/1 'DM Sans', sans-serif; letter-spacing: .18em; text-transform: uppercase; margin-right: 28px; color: rgba(255,255,255,.55); }
        .th-strip span.f { color: #fdd835; }
        .th-strip i { font-style: normal; color: rgba(255,255,255,.22); margin-right: 28px; font-weight: 400; }
        @keyframes th-slide { to { transform: translateX(-50%); } }
        @media (max-width: 900px) { .th-hero { grid-template-columns: 1fr; padding-top: 48px; } .th-stage { order: 2; } }
        @media (prefers-reduced-motion: reduce) { .th-ring, .th-ld, .th-co { animation: none; stroke-dashoffset: 0; opacity: 1; } .th-spin, .th-strip div, .th-tw, .th-bub, .th-ping { animation: none; } }
      `}</style>
      <div className="th-hero">
        <div>
          <div className="th-eyebrow">Hero product · THIN-OL® &amp; THINOL GREEN™</div>
          <h2>
            Beyond colour.
            <span>Built for performance.</span>
          </h2>
          <p className="th-lead">
            Engineered by {SITE.maker} for superior spreadability, gloss retention, and safer handling. Featuring{' '}
            <strong style={{ color: '#4ade80' }}>THINOL GREEN™ (900 ml)</strong>,{' '}
            <strong style={{ color: '#fdd835' }}>THIN-OL® ICM+</strong>,{' '}
            <strong style={{ color: '#fff' }}>MTO</strong>, and our complete industrial thinner range.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            {['THINOL GREEN 900 ml', '100 ml – 20L Packs', 'MTO & NC Thinners', 'No Flash Point · Low VOC'].map((s) => (
              <span
                key={s}
                style={{
                  padding: '6px 13px',
                  borderRadius: 999,
                  background: s.includes('GREEN') ? 'rgba(74, 222, 128, 0.14)' : 'rgba(255,255,255,0.08)',
                  border: s.includes('GREEN') ? '1px solid rgba(74, 222, 128, 0.45)' : '1px solid rgba(255,255,255,0.16)',
                  fontSize: '0.8rem',
                  color: s.includes('GREEN') ? '#86efac' : '#e2e8f0',
                }}
              >
                {s}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <Link
              to="/products/thinol-green"
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: 'rgba(74, 222, 128, 0.18)',
                border: '1px solid rgba(74, 222, 128, 0.5)',
                color: '#86efac',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              THINOL GREEN (900 ml) →
            </Link>
            <Link
              to="/products/mto-thinner"
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#f4f5fb',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              MTO Thinner →
            </Link>
            <Link
              to="/products?cat=thinners"
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#f4f5fb',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Full Thinner Range →
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22, alignItems: 'center' }}>
            <Link className="th-cta" style={{ marginTop: 0 }} to="/products?cat=thinners">
              Explore THIN-OL <ArrowRight size={18} />
            </Link>
            <a
              className="th-cta"
              style={{
                marginTop: 0,
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.28)',
              }}
              href={waLink('Hello INVENTO, I would like to enquire about THIN-OL (Volume Additor / THIN-OL GREEN).')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Enquire on WhatsApp
            </a>
          </div>
        </div>
        <div className="th-stage">
          <svg
            ref={scRef}
            viewBox="0 0 760 700"
            role="img"
            aria-label="THIN-OL volume additor bottle, 1 litre, with callouts for ICM+ formula, gloss enhancer, volume additor and no flash point"
          >
            <defs>
              <linearGradient id="th-beam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                <stop offset="1" stopColor="#9fd8ff" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="th-glw">
                <stop offset="0" stopColor="#4cc3ff" stopOpacity=".38" />
                <stop offset=".7" stopColor="#1b6fd0" stopOpacity=".12" />
                <stop offset="1" stopColor="#1b6fd0" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="th-flr">
                <stop offset="0" stopColor="#9fd8ff" stopOpacity=".35" />
                <stop offset="1" stopColor="#9fd8ff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="th-rbw" x1="0" x2="1">
                <stop offset="0" stopColor="#ff3d4f" />
                <stop offset=".2" stopColor="#ff9b1a" />
                <stop offset=".4" stopColor="#fdd835" />
                <stop offset=".6" stopColor="#35c46a" />
                <stop offset=".8" stopColor="#3d7bff" />
                <stop offset="1" stopColor="#a54dff" />
              </linearGradient>
              <linearGradient id="th-pet" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".5" />
                <stop offset=".14" stopColor="#fff" stopOpacity=".06" />
                <stop offset=".82" stopColor="#fff" stopOpacity=".1" />
                <stop offset="1" stopColor="#fff" stopOpacity=".55" />
              </linearGradient>
              <linearGradient id="th-cu" x1="0" x2="1">
                <stop offset="0" stopColor="#8a4a1e" />
                <stop offset=".5" stopColor="#f0a35e" />
                <stop offset="1" stopColor="#c97b3a" />
              </linearGradient>
              <linearGradient id="th-tl" x1="0" x2="1">
                <stop offset="0" stopColor="#0c4852" />
                <stop offset=".55" stopColor="#14b8c8" />
                <stop offset="1" stopColor="#0c6a78" />
              </linearGradient>
              <linearGradient id="th-cap" x1="0" x2="1">
                <stop offset="0" stopColor="#15151a" />
                <stop offset=".3" stopColor="#4a4a55" />
                <stop offset=".6" stopColor="#141418" />
                <stop offset="1" stopColor="#050508" />
              </linearGradient>
              <radialGradient id="th-gla">
                <stop offset="0" stopColor="#fff" stopOpacity=".55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <pattern id="th-bc" width="4" height="10" patternUnits="userSpaceOnUse">
                <rect width="2" height="10" fill="#fff" />
                <rect x="2.5" width=".9" height="10" fill="#fff" />
              </pattern>
              <linearGradient id="th-rfg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".6" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id="th-rfm" maskUnits="userSpaceOnUse" x="0" y="600" width="760" height="100">
                <rect x="0" y="600" width="760" height="100" fill="url(#th-rfg)" />
              </mask>
              <filter id="th-bl">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <clipPath id="th-bcl">
                <path d="M80 56L80 78C80 112 14 132 14 206L14 514Q14 540 40 540L180 540Q206 540 206 514L206 206C206 132 140 112 140 78L140 56Z" />
              </clipPath>
              <g id="th-bot">
                <image
                  href="/images/thinol-bottle.png"
                  x="-10"
                  y="0"
                  width="240"
                  height="545"
                  preserveAspectRatio="xMidYMid meet"
                />
              </g>
            </defs>
            <path d="M350 0H410L590 610H170Z" fill="url(#th-beam)" filter="url(#th-bl)" />
            <circle cx="380" cy="360" r="240" fill="url(#th-glw)" />
            <g id="th-sp">
              {sparkles.map((s, i) => (
                <circle
                  key={i}
                  className="th-tw"
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill={s.fill}
                  style={{ '--d': s.d } as React.CSSProperties}
                />
              ))}
            </g>
            <ellipse cx="380" cy="603" rx="250" ry="34" fill="url(#th-flr)" />
            <ellipse cx="380" cy="602" rx="214" ry="26" fill="#0a1236" stroke="url(#th-rbw)" strokeWidth="1.8" />
            <g mask="url(#th-rfm)" opacity=".42">
              <g transform="translate(0 1200) scale(1 -1)">
                <use id="th-u2" href="#th-bot" />
              </g>
            </g>
            <use id="th-u1" href="#th-bot" style={{ filter: 'drop-shadow(0 28px 34px rgba(0, 0, 0, 0.55))' }} />
            <g className="th-co" style={{ '--i': 0 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 0 } as React.CSSProperties} d="M196 126C262 126 290 196 336 214" />
              <circle className="th-dot" cx="336" cy="214" r="5" />
              <circle className="th-ping" style={{ '--i': 0 } as React.CSSProperties} cx="336" cy="214" r="5" />
              <rect x="18" y="104" width="178" height="44" rx="22" />
              <text x="107" y="132" textAnchor="middle">No Flash Point</text>
            </g>
            <g className="th-co" style={{ '--i': 1 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 1 } as React.CSSProperties} d="M168 316C250 316 270 400 318 418" />
              <circle className="th-dot" cx="318" cy="418" r="5" />
              <circle className="th-ping" style={{ '--i': 1 } as React.CSSProperties} cx="318" cy="418" r="5" />
              <rect x="8" y="294" width="160" height="44" rx="22" />
              <text x="88" y="322" textAnchor="middle">ICM+ Formula</text>
            </g>
            <g className="th-co" style={{ '--i': 2 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 2 } as React.CSSProperties} d="M566 196C500 196 470 300 424 372" />
              <circle className="th-dot" cx="424" cy="372" r="5" />
              <circle className="th-ping" style={{ '--i': 2 } as React.CSSProperties} cx="424" cy="372" r="5" />
              <rect x="566" y="174" width="176" height="44" rx="22" />
              <text x="654" y="202" textAnchor="middle">Volume Additor</text>
            </g>
            <g className="th-co" style={{ '--i': 3 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 3 } as React.CSSProperties} d="M556 452C510 452 470 480 416 506" />
              <circle className="th-dot" cx="416" cy="506" r="5" />
              <circle className="th-ping" style={{ '--i': 3 } as React.CSSProperties} cx="416" cy="506" r="5" />
              <rect x="556" y="430" width="188" height="44" rx="22" />
              <text x="650" y="458" textAnchor="middle">Gloss Enhancer™</text>
            </g>
          </svg>
        </div>
      </div>
      <div className="th-strip" aria-hidden="true">
        <div>
          {[0, 1, 2, 3].map((k) =>
            MARQUEE_WORDS.map((t, i) => (
              <span key={`${k}-${i}`} className={i % 2 ? 'f' : undefined}>
                {t}
                <i>/</i>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
