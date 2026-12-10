import { useEffect, useRef, useState } from 'react'

const COLORS = ['#0d1c3d', '#e53935', '#fb8c00', '#43a047', '#00acc1', '#1e88e5']
const TOTAL = 2800
const HOLD_MS = 250

export default function PaintSplash() {
  const [phase, setPhase] = useState<'painting' | 'out' | 'done'>('painting')
  const [pct, setPct] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    const roller = rollerRef.current
    if (!cv || !roller) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const W = (cv.width = window.innerWidth)
    const H = (cv.height = window.innerHeight)
    const ROWS = window.innerWidth < 600 ? 5 : COLORS.length
    const rowH = Math.ceil(H / ROWS)
    roller.style.height = `${rowH * 0.92}px`

    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
    let start: number | null = null
    let lastX = 0
    let lastRow = -1
    let raf = 0
    let t1 = 0
    let t2 = 0

    const frame = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / TOTAL, 1)
      const rp = p * ROWS
      const row = Math.min(Math.floor(rp), ROWS - 1)
      const t = ease(rp - row > 1 ? 1 : rp - row)
      const ltr = row % 2 === 0
      const x = ltr ? t * W : W - t * W
      const y0 = row * rowH

      if (row !== lastRow) {
        if (lastRow >= 0) {
          ctx.fillStyle = COLORS[lastRow % COLORS.length]
          ctx.fillRect(0, lastRow * rowH, W, rowH + 1)
        }
        lastRow = row
        lastX = ltr ? 0 : W
      }

      ctx.fillStyle = COLORS[row % COLORS.length]
      const a = Math.min(lastX, x)
      const b = Math.max(lastX, x)
      ctx.fillRect(a - 2, y0, b - a + 4, rowH + 1)
      ctx.fillStyle = 'rgba(255,255,255,.14)'
      ctx.fillRect(ltr ? x - 6 : x, y0, 6, rowH + 1)
      lastX = x

      roller.style.left = `${x}px`
      roller.style.top = `${y0 + rowH / 2}px`
      setPct(Math.floor(p * 100))

      if (p < 1) {
        raf = requestAnimationFrame(frame)
      } else {
        ctx.fillStyle = COLORS[(ROWS - 1) % COLORS.length]
        ctx.fillRect(0, (ROWS - 1) * rowH, W, rowH + 1)
        setPct(100)
        roller.style.opacity = '0'
        t1 = window.setTimeout(() => {
          setPhase('out')
          t2 = window.setTimeout(() => setPhase('done'), 850)
        }, HOLD_MS)
      }
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`roller-splash ${phase === 'out' ? 'out' : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className="roller-canvas" />
      <div className="roller-brand">INVENTO PAINTS</div>
      <div ref={rollerRef} className="roller-head" />
      <div className="roller-counter">
        <span>{pct}</span>
        <small>%</small>
      </div>
    </div>
  )
}
