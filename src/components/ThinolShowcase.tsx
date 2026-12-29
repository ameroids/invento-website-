import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SITE } from '../data/categories'
import { waLink } from '../utils/whatsapp'

const MARQUEE_WORDS = ['THIN-OL® ICM+', 'THINOL GREEN™', 'MAROTI A1-2000', 'MAROTI SK-800', 'SHINE-OL NC', 'APPLE INFINITY', 'TARA SHINE']

const ACCENT_COLORS = ['#fdd835', '#ff8f1a', '#4ade80', '#38bdf8', '#c084fc']

export default function ThinolShowcase() {
  const scRef = useRef<SVGSVGElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [colorIdx, setColorIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setColorIdx((i) => (i + 1) % ACCENT_COLORS.length), 3500)
    return () => clearInterval(id)
  }, [])

  const accent = ACCENT_COLORS[colorIdx]

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const d = ctx.createImageData(228, 68)
    let raf = 0
    let visible = true
    let last = 0
    const draw = (now: number) => {
      if (!visible) return
      if (now - last < 33) {
        if (!reduce) raf = requestAnimationFrame(draw)
        return
      }
      last = now
      const k = (reduce ? 0 : now) / 1400
      for (let y = 0; y < 68; y++) {
        for (let x = 0; x < 228; x++) {
          const u = x / 11
          const v = y / 5
          const w = Math.sin(u + Math.sin(v + k)) + Math.sin(v * 1.3 + Math.sin(u * 0.7 - k))
          const l = Math.pow(Math.max(0, 1 - Math.abs(w)), 5)
          const e = Math.max(0, 1 - Math.hypot((x - 114) / 114, (y - 34) / 34))
          const i = (y * 228 + x) * 4
          d.data[i] = 255
          d.data[i + 1] = 190
          d.data[i + 2] = 105
          d.data[i + 3] = l * e * 230
        }
      }
      ctx.putImageData(d, 0, 0)
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !reduce) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.05 },
    )
    io.observe(cv)
    raf = requestAnimationFrame(draw)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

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
        .th-stage { justify-self: center; width: min(100%, 720px); position: relative; aspect-ratio: 760 / 700; overflow: hidden; }
        .th-stage > * { position: absolute; }
        .th-fx { pointer-events: none; }
        #th-glow { inset: 0; background: radial-gradient(ellipse 25% 29% at 50% 37%, #ffb65ccc, #c8702855 45%, #0000 75%); }
        #th-floor { left: 12%; width: 76%; top: 81%; height: 17%; background: radial-gradient(closest-side, #ffb45a77, #0000); }
        .th-canvas { left: 20%; width: 60%; top: 81%; height: 17%; mix-blend-mode: screen; pointer-events: none; }
        .th-b { left: 34.17%; width: 31.8%; top: 6%; aspect-ratio: 267 / 644; --u: url(/images/thinol-bottle.png); }
        .th-b img { width: 100%; height: 100%; object-fit: contain; display: block; filter: brightness(1.06) contrast(1.06) drop-shadow(-3px 0 4px #ffb45acc) drop-shadow(3px 0 5px #4fd8cc88); }
        .th-in { position: absolute; inset: 0; -webkit-mask: var(--u) center/100% 100% no-repeat; mask: var(--u) center/100% 100% no-repeat; mix-blend-mode: screen; pointer-events: none; }
        .th-liq { background: radial-gradient(ellipse 48% 17% at 50% 31%, #ffc266, #0000); }
        .th-sw { background: linear-gradient(105deg, #0000 42%, #fff8 50%, #0000 58%) 150% 0/300% 100% no-repeat; animation: th-sw 5s ease-in-out infinite; }
        @keyframes th-sw { 0% { background-position: 100% 0; } 40%, 100% { background-position: 0 0; } }
        @media (prefers-reduced-motion: reduce) { .th-sw { animation: none !important; } }
        .th-stage svg { inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
        .th-stage svg .th-co { pointer-events: auto; }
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
        @media (max-width: 600px) {
          .th-partner-banner { flex-direction: column; align-items: stretch !important; padding: 14px 16px !important; }
          .th-partner-banner > span:last-child { align-self: flex-start; }
          .th-cta-row { flex-direction: column; align-items: stretch !important; }
          .th-cta-row .th-cta { justify-content: center; width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) { .th-ring, .th-ld, .th-co { animation: none; stroke-dashoffset: 0; opacity: 1; } .th-spin, .th-strip div, .th-tw, .th-bub, .th-ping { animation: none; } }
      `}</style>
      <div className="th-hero">
        <div>
          <div className="th-eyebrow" style={{ fontSize: 18, letterSpacing: '0.2em' }}>THINOL</div>
          <h2>
            Pure Thinning.
            <span>Zero Compromise.</span>
          </h2>
          <p className="th-lead">
            Featuring <strong style={{ color: '#4ade80' }}>THINOL GREEN™ (900 ml)</strong>,{' '}
            <strong style={{ color: '#fdd835' }}>THIN-OL® ICM+</strong>, and <strong style={{ color: '#fff' }}>MTO</strong>.
          </p>
          <a
            className="th-partner-banner"
            href={waLink('Hi INVENTO, I am interested in becoming a THINOL Dealer (₹25,000) / Area Distributor (₹1 Lakh).')}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: 18,
              padding: '11px 16px',
              borderRadius: 12,
              background: `${accent}18`,
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: `1px solid ${accent}66`,
              boxShadow: `0 8px 28px ${accent}22`,
              color: '#f4f5fb',
              fontSize: '0.9rem',
              fontWeight: 600,
              lineHeight: 1.45,
              maxWidth: 520,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'border-color 0.8s ease, background-color 0.8s ease, box-shadow 0.8s ease, transform 0.2s ease',
            }}
          >
            <span>
              <strong style={{ color: accent, transition: 'color 0.8s ease' }}>Partner with INVENTO:</strong> Become a THINOL Dealer at just ₹25,000 &amp; Area Distributor at ₹1 Lakh.
            </span>
            <span
              style={{
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 99,
                background: accent,
                color: '#050a22',
                fontSize: '0.78rem',
                fontWeight: 800,
                whiteSpace: 'nowrap',
                transition: 'background-color 0.8s ease',
              }}
            >
              <MessageCircle size={14} /> Contact Now
            </span>
          </a>
          <div className="th-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18, alignItems: 'center' }}>
            <Link className="th-cta" style={{ marginTop: 0 }} to="/products?cat=thinners">
              Explore Products <ArrowRight size={18} />
            </Link>
            <Link
              className="th-cta"
              style={{
                marginTop: 0,
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.28)',
              }}
              to="/contact"
            >
              Partner with INVENTO
            </Link>
          </div>
        </div>
        <div className="th-stage">
          <div id="th-glow" className="th-fx" />
          <div id="th-floor" className="th-fx" />
          <canvas ref={canvasRef} className="th-fx th-canvas" width={228} height={68} />
          <div className="th-b">
            <img src="/images/thinol-bottle.png" alt="THIN-OL volume additor bottle, 1 litre" />
            <div className="th-in th-liq" />
            <div className="th-in th-sw" />
          </div>
          <svg
            ref={scRef}
            viewBox="0 0 760 700"
            role="img"
            aria-label="THIN-OL volume additor bottle, 1 litre, with callouts for no bad smell, no irritation, no thinner mix and 99.9% pure MTO"
          >
            <defs />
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
            <g className="th-co" style={{ '--i': 0 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 0 } as React.CSSProperties} d="M196 126C262 126 290 196 336 214" />
              <circle className="th-dot" cx="336" cy="214" r="5" />
              <circle className="th-ping" style={{ '--i': 0 } as React.CSSProperties} cx="336" cy="214" r="5" />
              <rect x="18" y="104" width="178" height="44" rx="22" />
              <text x="107" y="132" textAnchor="middle">No Bad Smell</text>
            </g>
            <g className="th-co" style={{ '--i': 1 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 1 } as React.CSSProperties} d="M168 316C250 316 270 400 318 418" />
              <circle className="th-dot" cx="318" cy="418" r="5" />
              <circle className="th-ping" style={{ '--i': 1 } as React.CSSProperties} cx="318" cy="418" r="5" />
              <rect x="8" y="294" width="160" height="44" rx="22" />
              <text x="88" y="322" textAnchor="middle">No Irritation</text>
            </g>
            <g className="th-co" style={{ '--i': 2 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 2 } as React.CSSProperties} d="M566 196C500 196 470 300 424 372" />
              <circle className="th-dot" cx="424" cy="372" r="5" />
              <circle className="th-ping" style={{ '--i': 2 } as React.CSSProperties} cx="424" cy="372" r="5" />
              <rect x="566" y="174" width="176" height="44" rx="22" />
              <text x="654" y="202" textAnchor="middle">No Thinner Mix</text>
            </g>
            <g className="th-co" style={{ '--i': 3 } as React.CSSProperties}>
              <path className="th-ld" pathLength="1" style={{ '--i': 3 } as React.CSSProperties} d="M556 452C510 452 470 480 416 506" />
              <circle className="th-dot" cx="416" cy="506" r="5" />
              <circle className="th-ping" style={{ '--i': 3 } as React.CSSProperties} cx="416" cy="506" r="5" />
              <rect x="556" y="430" width="188" height="44" rx="22" />
              <text x="650" y="458" textAnchor="middle">99.9% Pure MTO</text>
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
