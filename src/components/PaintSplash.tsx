import { useEffect, useRef, useState } from 'react'

const BRAND = 'INVENTO'
const TAGLINE = 'Inventing Tomorrow, Today!'
const SUB = 'Paints & Coatings'

// Theme colours: Navy background (#071126 / #0d1c3d), Orange paint (#f57c00), Cyan (#00acc1), Blue (#1e88e5)
const PAINT_RGB: [number, number, number] = [245, 124, 0]
const CYAN = '#00acc1'
const BLUE = '#1e88e5'

const cl = (v: number) => Math.max(0, Math.min(1, v))
const eio = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)
const rnd = (a: number, b: number) => a + Math.random() * (b - a)

export default function PaintSplash() {
  const [phase, setPhase] = useState<'in' | 'go' | 'out' | 'done'>('in')
  const rootRef = useRef<HTMLDivElement>(null)
  const cvRef = useRef<HTMLCanvasElement>(null)
  const txRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cv = cvRef.current
    const tx = txRef.current
    if (!cv || !tx) return
    const c = cv.getContext('2d')
    if (!c) return

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0
    let H = 0
    let dpr = 1
    let P: HTMLCanvasElement
    let pc: CanvasRenderingContext2D
    let T: HTMLCanvasElement
    let tc: CanvasRenderingContext2D
    let raf = 0
    let outTimer = 0
    let run = true
    let isOut = false
    let goTriggered = false
    let t0 = 0
    let lastX: (number | null)[] = [null, null, null]

    interface Drip {
      x: number
      w: number
      len: number
      s: number
      d: number
      done: boolean
      cur: number
    }
    interface Splat {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      c: string
      on: boolean
      landed: boolean
      lt: number
    }

    const G: {
      px0: number
      px1: number
      ph: number
      top: number
      y1: number
      band: number
      fs: number
      drips: Drip[]
      sp: Splat[]
    } = {
      px0: 0,
      px1: 0,
      ph: 0,
      top: 0,
      y1: 0,
      band: 0,
      fs: 100,
      drips: [],
      sp: [],
    }

    const layout = () => {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = W * dpr
      cv.height = H * dpr

      P = document.createElement('canvas')
      P.width = W * dpr
      P.height = H * dpr
      pc = P.getContext('2d')!
      pc.scale(dpr, dpr)

      T = document.createElement('canvas')
      T.width = W * dpr
      T.height = H * dpr
      tc = T.getContext('2d')!

      const pw = Math.min(W * 0.88, 1180)
      const ph = W < 600 ? Math.min(H * 0.3, pw * 0.52) : Math.min(H * 0.42, pw * 0.34)
      G.px0 = (W - pw) / 2
      G.px1 = G.px0 + pw
      G.ph = ph
      G.top = Math.max(56, (H - (ph * 1.5 + 150)) / 2)
      G.y1 = G.top + ph
      G.band = ph / 3

      c.font = '700 100px "Space Grotesk","Manrope",system-ui,sans-serif'
      const m = c.measureText(BRAND).width + BRAND.length * 6
      G.fs = Math.min((pw * 0.8) / m * 100, ph * 0.62)

      tx.style.top = `${G.y1 + ph * 0.5 + 6}px`

      G.drips = []
      const n = W < 600 ? 5 : 8
      for (let i = 0; i < n; i++) {
        G.drips.push({
          x: G.px0 + pw * ((i + 0.5) / n) + rnd(-pw * 0.03, pw * 0.03),
          w: rnd(0.012, 0.022) * pw * (W < 600 ? 1.3 : 1),
          len: rnd(0.14, 0.46) * ph,
          s: rnd(0, 0.9),
          d: rnd(1.4, 2.8),
          done: false,
          cur: 0,
        })
      }

      G.sp = []
      for (let k = 0; k < 20; k++) {
        G.sp.push({
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          r: rnd(2, 7) * (pw / 1000),
          c: k % 3 === 0 ? CYAN : k % 7 === 0 ? BLUE : `rgb(${PAINT_RGB[0]},${PAINT_RGB[1]},${PAINT_RGB[2]})`,
          on: false,
          landed: false,
          lt: 0,
        })
      }

      pc.clearRect(0, 0, W, H)
    }

    const col = (x: number, y0: number, h: number, front: number) => {
      const j = rnd(-0.9, 0.9)
      const sh = rnd(-9, 9)
      let r = PAINT_RGB[0] + sh
      let g = PAINT_RGB[1] + sh
      let b = PAINT_RGB[2] + sh * 0.7
      if (front > 0) {
        r += 14 * front
        g += 12 * front
        b += 10 * front
      }
      if (Math.random() < 0.06) {
        r -= 14
        g -= 10
        b -= 8
      }
      pc.fillStyle = `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},0.94)`
      pc.fillRect(x, y0 + j * 2.4, 1.7, h + j * 2.4 + rnd(-2.2, 2.2))
    }

    const rollerAt = (t: number) => {
      const tt = t - 0.35
      const L = 0.75
      const gap = 0.12
      const px0 = G.px0 - 70
      const px1 = G.px1 + 70
      const k = Math.floor(tt / (L + gap))
      if (tt < 0) return { k: 0, x: px0, paint: false, dir: 1, vis: cl(1 + tt * 2.5), exit: 0 }
      if (k > 2) {
        const e = cl((tt - 3 * (L + gap)) / 0.5)
        return { k: 2, x: px1 + e * e * 400, paint: false, dir: 1, vis: 1, exit: e }
      }
      const lt = tt - k * (L + gap)
      const p = cl(lt / L)
      const e = eio(p)
      const dir = k % 2 ? -1 : 1
      const x = dir > 0 ? px0 + (px1 - px0) * e : px1 - (px1 - px0) * e
      return { k, x, paint: lt <= L, dir, vis: 1, exit: 0 }
    }

    const paint = (t: number) => {
      const r = rollerAt(t)
      const k = r.k
      if (!r.paint || r.vis < 1) return
      const y0 = G.top + k * G.band - (k ? G.band * 0.04 : 0)
      const h = G.band * (k ? 1.08 : 1.05) + (k === 2 ? G.band * 0.04 : 0)
      const x = r.x
      const pv = lastX[k] ?? x
      let a = Math.min(pv, x)
      let b = Math.max(pv, x)
      a = Math.max(a, G.px0)
      b = Math.min(b, G.px1)
      for (let xx = a; xx < b; xx += 1.7) {
        const f = r.dir > 0 ? cl(1 - (x - xx) / 60) : cl(1 - (xx - x) / 60)
        col(xx, y0, h, f)
      }
      lastX[k] = x
    }

    const roller = (t: number) => {
      const r = rollerAt(t)
      if (r.vis <= 0 || r.exit >= 1) return
      const k = Math.min(2, r.k)
      const y0 = G.top + k * G.band - (k ? G.band * 0.04 : 0)
      const h = G.band * 1.08
      const rw = Math.max(24, G.band * 0.3)
      const x = r.x
      const dir = r.dir

      c.save()
      c.globalAlpha = r.vis
      const bx = x - dir * rw * 1.7
      const mid = y0 + h / 2
      c.strokeStyle = '#94a3b8'
      c.lineWidth = Math.max(3, rw * 0.1)
      c.lineCap = 'round'
      c.lineJoin = 'round'
      c.beginPath()
      c.moveTo(x, y0 - 4)
      c.lineTo(bx, y0 - 4)
      c.lineTo(bx, y0 + h + 4)
      c.lineTo(x, y0 + h + 4)
      c.stroke()

      const hx = bx - dir * G.band * 0.9
      c.beginPath()
      c.moveTo(bx, mid)
      c.lineTo(hx, mid)
      c.stroke()

      c.fillStyle = '#1e293b'
      const gl = G.band * 0.8
      const gw = rw * 0.55
      c.beginPath()
      c.roundRect(Math.min(hx, hx - dir * gl), mid - gw / 2, gl, gw, gw / 2)
      c.fill()

      const g = c.createLinearGradient(x - rw / 2, 0, x + rw / 2, 0)
      g.addColorStop(0, '#c25e00')
      g.addColorStop(0.35, '#ffb74d')
      g.addColorStop(0.6, '#f57c00')
      g.addColorStop(1, '#9a4700')
      c.fillStyle = g
      c.beginPath()
      c.roundRect(x - rw / 2, y0 - 2, rw, h + 4, rw * 0.35)
      c.fill()

      c.strokeStyle = 'rgba(255,255,255,.2)'
      c.lineWidth = 1
      for (let i = 0; i < 6; i++) {
        const yy = y0 + 4 + (i * (h - 8)) / 5
        c.beginPath()
        c.moveTo(x - rw / 2 + 3, yy)
        c.lineTo(x + rw / 2 - 3, yy)
        c.stroke()
      }

      c.fillStyle = 'rgba(255,255,255,.35)'
      c.beginPath()
      c.roundRect(x - rw * 0.28, y0 + 6, rw * 0.14, h - 12, 4)
      c.fill()

      c.fillStyle = '#cbd5e1'
      c.fillRect(x - 3, y0 - 6, 6, 4)
      c.fillRect(x - 3, y0 + h + 2, 6, 4)
      c.restore()
    }

    const drips = (t: number) => {
      const d0 = 2.6
      G.drips.forEach((d) => {
        const lt = (t - d0 - d.s) / d.d
        if (lt <= 0 || d.done) return
        const p = cl(lt)
        const e = 1 - Math.pow(1 - p, 2.6)
        const len = d.len * e
        const py = G.y1 - 6
        pc.fillStyle = `rgb(${PAINT_RGB[0]},${PAINT_RGB[1]},${PAINT_RGB[2]})`
        pc.beginPath()
        pc.roundRect(d.x - d.w / 2, py, d.w, Math.max(0, len - d.cur > 0 ? len + 2 : 2), d.w / 2)
        pc.fill()
        const by = G.y1 + len
        pc.beginPath()
        pc.arc(d.x, by, d.w * 0.78, 0, Math.PI * 2)
        pc.fill()
        pc.fillStyle = 'rgba(255,255,255,.16)'
        pc.beginPath()
        pc.arc(d.x - d.w * 0.2, by - d.w * 0.15, d.w * 0.22, 0, Math.PI * 2)
        pc.fill()
        d.cur = len
        if (p >= 1) d.done = true
      })
    }

    const splat = (t: number) => {
      const s0 = 2.35
      G.sp.forEach((s, i) => {
        if (!s.on && t > s0 + i * 0.02) {
          s.on = true
          s.x = G.px1 - rnd(0, G.px1 - G.px0) * 0.15
          s.y = G.top + G.ph * rnd(0.2, 0.8)
          const a = rnd(-1.2, -0.1) + (i % 2 ? 0 : Math.PI + 0.4)
          s.vx = Math.cos(a) * rnd(140, 420)
          s.vy = Math.sin(a) * rnd(140, 420) - 80
          s.lt = t
        }
        if (s.on && !s.landed) {
          const dt = 1 / 60
          s.vy += 900 * dt
          s.x += s.vx * dt
          s.y += s.vy * dt
          c.fillStyle = s.c
          c.beginPath()
          c.arc(s.x, s.y, s.r, 0, Math.PI * 2)
          c.fill()
          if (s.y > H * 0.9 || s.x < 0 || s.x > W || t - s.lt > 1.1) {
            s.landed = true
            if (s.x > 0 && s.x < W && s.y < H) {
              pc.fillStyle = s.c
              pc.beginPath()
              pc.ellipse(s.x, Math.min(s.y, H * 0.9), s.r * 1.1, s.r * 0.8, 0, 0, Math.PI * 2)
              pc.fill()
            }
          }
        }
      })
    }

    const triggerOutro = () => {
      if (isOut) return
      isOut = true
      setPhase('out')
      outTimer = window.setTimeout(() => {
        run = false
        setPhase('done')
      }, 750)
    }

    const frame = (now: number) => {
      if (!run) return
      raf = requestAnimationFrame(frame)
      const t = RM ? 9 : (now - t0) / 1000
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.clearRect(0, 0, W, H)

      if (!RM) {
        paint(t)
        drips(t)
      }

      tc.setTransform(1, 0, 0, 1, 0, 0)
      tc.globalCompositeOperation = 'source-over'
      tc.clearRect(0, 0, T.width, T.height)
      tc.drawImage(P, 0, 0)
      tc.globalCompositeOperation = 'destination-out'
      tc.setTransform(dpr, 0, 0, dpr, 0, 0)
      tc.font = `700 ${G.fs}px "Space Grotesk","Manrope",system-ui,sans-serif`
      tc.textAlign = 'center'
      tc.textBaseline = 'middle'
      if ('letterSpacing' in tc) {
        ;(tc as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${G.fs * 0.06}px`
      }
      tc.fillStyle = '#000'
      tc.fillText(BRAND, W / 2 + G.fs * 0.03, G.top + G.ph / 2 + G.fs * 0.04)

      c.setTransform(1, 0, 0, 1, 0, 0)
      c.drawImage(T, 0, 0)
      c.setTransform(dpr, 0, 0, dpr, 0, 0)

      splat(t)
      if (!RM) roller(t)

      if (t > 2.9 && !goTriggered) {
        goTriggered = true
        setPhase('go')
      }
      if (!isOut && t > 5.4) {
        triggerOutro()
      }
    }

    const onResize = () => {
      if (run && !isOut) {
        layout()
        lastX = [null, null, null]
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') triggerOutro()
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)

    const startAnim = () => {
      layout()
      t0 = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const fontsReady = document.fonts?.load
      ? Promise.all([document.fonts.load('700 100px "Space Grotesk"'), document.fonts.ready]).catch(() => {})
      : Promise.resolve()

    fontsReady.then(() => {
      if (run) startAnim()
    })

    const rootEl = rootRef.current
    const onSkipClick = () => triggerOutro()
    rootEl?.addEventListener('click', onSkipClick)

    return () => {
      run = false
      cancelAnimationFrame(raf)
      clearTimeout(outTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
      rootEl?.removeEventListener('click', onSkipClick)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      ref={rootRef}
      id="invento-splash"
      className={phase === 'out' ? 'rs-splash out' : phase === 'go' ? 'rs-splash go' : 'rs-splash'}
      role="dialog"
      aria-label="INVENTO splash screen"
    >
      <style>{`
        .rs-splash {
          position: fixed;
          inset: 0;
          z-index: 99999;
          overflow: hidden;
          background: radial-gradient(90% 80% at 50% 45%, #0d1c3d, #071126 70%, #040a18 100%);
          transition: opacity 0.75s ease, visibility 0.75s;
        }
        .rs-splash.out {
          opacity: 0;
          visibility: hidden;
        }
        .rs-cv {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          filter: drop-shadow(0 14px 24px rgba(0, 0, 0, 0.45));
        }
        .rs-tx {
          position: absolute;
          left: 0;
          right: 0;
          text-align: center;
          pointer-events: none;
          padding: 0 16px;
        }
        .rs-chips {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: clamp(12px, 2.2vh, 20px);
        }
        .rs-chips i {
          width: 18px;
          height: 18px;
          border-radius: 6px;
          transform: scale(0) rotate(-40deg);
          box-shadow: 0 6px 12px -4px rgba(0, 0, 0, 0.5);
          transition: transform 0.7s cubic-bezier(0.2, 1.6, 0.4, 1);
        }
        .rs-chips i:nth-child(1) { background: #e53935; }
        .rs-chips i:nth-child(2) { background: #f57c00; transition-delay: 0.12s; }
        .rs-chips i:nth-child(3) { background: #00acc1; transition-delay: 0.24s; }
        .rs-chips i:nth-child(4) { background: #1e88e5; transition-delay: 0.36s; }
        .rs-splash.go .rs-chips i { transform: none; }
        .rs-tag {
          font: italic 600 clamp(22px, 3vw, 44px)/1.1 "Cormorant Garamond", Georgia, serif;
          color: #ffffff;
          opacity: 0;
          transform: translateY(14px);
          filter: blur(6px);
          transition: all 1.1s 0.15s cubic-bezier(0.2, 0.9, 0.2, 1);
        }
        .rs-splash.go .rs-tag {
          opacity: 1;
          transform: none;
          filter: none;
        }
        .rs-sub {
          margin-top: clamp(10px, 1.8vh, 18px);
          font: 700 clamp(10px, 1vw, 13px)/1 "DM Sans", system-ui, sans-serif;
          letter-spacing: 0.8em;
          padding-left: 0.8em;
          color: #94a3b8;
          text-transform: uppercase;
          opacity: 0;
          transition: opacity 1.2s 0.45s, letter-spacing 1.8s 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .rs-splash.go .rs-sub {
          opacity: 1;
          letter-spacing: 0.5em;
          padding-left: 0.5em;
        }
        .rs-skip {
          position: absolute;
          right: 22px;
          bottom: 18px;
          font: 700 10px "DM Sans", system-ui, sans-serif;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #94a3b8;
          background: none;
          border: 0;
          cursor: pointer;
          padding: 6px 4px;
          opacity: 0;
          animation: rs-sk 0.8s 1.6s forwards;
        }
        @keyframes rs-sk { to { opacity: 1; } }
        .rs-skip:hover { color: #ffffff; }
        @media (prefers-reduced-motion: reduce) {
          .rs-chips i, .rs-tag, .rs-sub { transition-duration: 0.001s !important; }
        }
      `}</style>
      <canvas ref={cvRef} className="rs-cv" />
      <div ref={txRef} className="rs-tx">
        <div className="rs-chips">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="rs-tag">{TAGLINE}</div>
        <div className="rs-sub">{SUB}</div>
      </div>
      <button
        className="rs-skip"
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setPhase('out')
          setTimeout(() => setPhase('done'), 750)
        }}
      >
        Skip
      </button>
    </div>
  )
}
