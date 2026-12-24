import { useCallback, useEffect, useRef } from 'react'

const SP: [number, number, number][] = [
  [255, 61, 90],   // #ff3d5a coral red
  [253, 216, 53],  // #fdd835 bright gold
  [0, 229, 255],   // #00e5ff electric cyan
  [213, 0, 249],   // #d500f9 vivid magenta
]

const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const ez = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

function spec(u: number) {
  const t = u * 3
  const i = Math.min(2, Math.floor(t))
  const f = t - i
  const a = SP[i]
  const b = SP[i + 1]
  return `rgb(${[0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)).join(',')})`
}

function rot(x: number, y: number, a: number): [number, number] {
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
}

function TOP(x: number) {
  if (x >= 554 && x <= 606) return 186
  if (x >= 495 && x <= 545) return 258
  if (x >= 416 && x <= 484) return 212
  if (x >= 340 && x <= 362) return 182
  if (x >= 150 && x <= 176) return 142
  if (x >= 80 && x < 400) {
    const k = Math.floor((x - 80) / 80)
    const f = (x - 80 - 80 * k) / 80
    return 286 + f * 40
  }
  if (x >= 16 && x < 80) return 348
  if (x >= 400 && x < 554) return 395
  return 470
}

const N = 161
const PR: number[] = []
for (let q = 0; q < N; q++) {
  let v = 0.55
  const x2 = q * 4
  for (let d = 0; d < 26; d++) {
    const xd = (d * 97.3 + 31) % 640
    const ad = 0.3 + ((d * 53) % 10) / 16
    const wd = 4 + ((d * 37) % 9)
    v += ad * Math.exp(-Math.pow((x2 - xd) / wd, 2))
  }
  PR[q] = Math.min(v, 1.4)
}

export default function AboutHeroCanvas({ progress }: { progress?: number }) {
  const scRef = useRef<SVGSVGElement>(null)
  const renderRef = useRef<((T: number) => void) | null>(null)
  const rafRef = useRef<number>(0)

  const startAnim = useCallback(() => {
    const sc = scRef.current
    if (!sc) return
    const $ = (id: string) => sc.querySelector(`#${id}`) as SVGElement | null

    const LX = 270
    const LY = 303
    const GR = 470
    const CX = 395
    const CY = 108
    const PI = Math.PI
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const render = (T: number) => {
      const u = cl((T - 1.85) / 4.6)
      const col = spec(u)
      const ap = ez(cl((T - 0.35) / 1.3))
      const ret = ez(cl((T - 6.1) / 1.1))
      const ent = cl(T / 0.5)
      const ang = -70 * ap * (1 - ret) + (ap > 0.99 && ret < 1 ? Math.sin(T * 2.4) * 1.2 : 0)
      const dy = (1 - ez(ent)) * -40 - ret * 70

      const can = $('ab2-can')
      if (can) {
        can.setAttribute('transform', `translate(${CX} ${CY + dy}) rotate(${ang})`)
        can.setAttribute('opacity', (ent * (1 - ret)).toFixed(3))
      }
      $('ab2-pnt')?.setAttribute('fill', col)
      $('ab2-sm2')?.setAttribute('fill', col)

      const lip = rot(-60, -72, (ang * PI) / 180)
      const lx = CX + lip[0]
      const ly = CY + dy + lip[1]
      const hd = ez(cl((T - 1.3) / 0.7))
      const tl = ez(cl((T - 5.9) / 0.6))
      const st = $('ab2-st')
      const sh = $('ab2-sh')
      const sd = $('ab2-sd')

      if (hd > 0 && tl < 1 && ap > 0.5 && st && sh && sd) {
        const dd = `M${lx.toFixed(1)} ${ly.toFixed(1)}C${(lx - 5 + Math.sin(T * 5) * 1.5).toFixed(1)} ${ly + 48} ${(LX + 9 + Math.sin(T * 4 + 1) * 2).toFixed(1)} ${LY - 85} ${LX} ${LY}`
        const da = `${Math.max(0.001, hd - tl)} 2`
        const w = 16 * (1 - 0.5 * cl((T - 5) / 1))
        ;[sd, st, sh].forEach((e) => {
          e.setAttribute('d', dd)
          e.setAttribute('stroke-dasharray', da)
          e.setAttribute('stroke-dashoffset', String(-tl))
          e.setAttribute('opacity', '1')
        })
        st.setAttribute('stroke', col)
        st.setAttribute('stroke-width', w.toFixed(1))
        sd.setAttribute('stroke-width', (w + 4).toFixed(1))
        sh.setAttribute('stroke-width', (w * 0.22).toFixed(1))
        sh.setAttribute('transform', 'translate(-3 -1)')
        sd.setAttribute('transform', 'translate(2 1)')
      } else {
        st?.setAttribute('opacity', '0')
        sh?.setAttribute('opacity', '0')
        sd?.setAttribute('opacity', '0')
      }

      const g = cl((T - 1.85) / 0.5)
      const pr = (g > 0 ? 6 + 30 * ez(g) : 0) * (1 - cl((T - 3) / 1.2))
      ;['ab2-pd', 'ab2-pdh'].forEach((id, j) => {
        const e = $(id)
        if (e) {
          e.setAttribute('rx', (pr * (j ? 0.35 : 1)).toFixed(1))
          e.setAttribute('ry', (pr * (j ? 0.08 : 0.2)).toFixed(1))
        }
      })
      $('ab2-pd')?.setAttribute('fill', col)

      let m = 'M0 0'
      let e = ''
      let on = false
      let B = ''
      let H = ''
      const ys: number[] = []
      const ds: [number, number][] = []

      for (let i = 0; i < N; i++) {
        const x = i * 4
        const tp = TOP(x)
        const t0 = 1.85 + Math.abs(x - LX) / 300 + Math.max(0, 300 - tp) / 250
        const p2 = cl((T - t0) / 4)
        const qq = cl(p2 + (PR[i] - 1) * p2 * (1 - p2) * 1.3)
        const dep = ez(qq) * (GR - tp)
        ys[i] = tp + dep
        ds[i] = [dep, GR - tp]
        m += `L${x} ${ys[i].toFixed(1)}`
        if (dep > 2 && dep < GR - tp - 2) {
          e += `${on ? 'L' : 'M'}${x} ${ys[i].toFixed(1)}`
          on = true
        } else {
          on = false
        }
      }

      for (let i = 1; i < N - 1; i++) {
        const dp = ds[i][0]
        if (dp > 8 && dp < ds[i][1] - 8 && ys[i] >= ys[i - 1] && ys[i] >= ys[i + 1]) {
          const bx = i * 4
          const by = ys[i] + 1
          B += `M${bx - 3.4} ${by.toFixed(1)}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0`
          H += `M${bx - 1.6} ${(by - 0.4).toFixed(1)}a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0`
        }
      }

      $('ab2-mp')?.setAttribute('d', `${m}L640 0Z`)
      $('ab2-ed')?.setAttribute('d', e || 'M0 0')
      $('ab2-e2')?.setAttribute('d', e || 'M0 0')
      $('ab2-bd')?.setAttribute('d', B || 'M0 0')
      $('ab2-bh')?.setAttribute('d', H || 'M0 0')
      $('ab2-glow')?.setAttribute('opacity', (u * 0.32).toFixed(3))
      $('ab2-gs')?.setAttribute('x', (-200 + 960 * ez(cl((T - 6.9) / 1.8))).toFixed(0))
      sc.classList.toggle('hit', T > 1.85)
      sc.classList.toggle('live', T > 6.9)
    }

    renderRef.current = render
    cancelAnimationFrame(rafRef.current)
    sc.classList.remove('hit', 'live')
    if (typeof progress === 'number') {
      render(progress * 8.7)
      return
    }
    if (reduce) {
      render(10)
      sc.classList.add('live')
      return
    }
    const t0 = performance.now()
    const f = (n: number) => {
      const T = (n - t0) / 1000
      render(T)
      if (T < 9) rafRef.current = requestAnimationFrame(f)
    }
    rafRef.current = requestAnimationFrame(f)
  }, [])

  useEffect(() => {
    if (typeof progress === 'number' && renderRef.current) {
      renderRef.current(progress * 8.7)
    }
  }, [progress])

  useEffect(() => {
    startAnim()
    return () => cancelAnimationFrame(rafRef.current)
  }, [startAnim])

  const sawtoothIndices = [0, 1, 2, 3]
  const windowIndices = [0, 1, 2, 3, 4, 5, 6, 7]
  const bgRects = Array.from({ length: 12 }, (_, i) => ({
    x: i * 56 - 6,
    bh: 44 + ((i * 37) % 7) * 16,
  }))
  const smokeItems = [
    [163, 146],
    [351, 186],
  ].flatMap((c, j) =>
    Array.from({ length: 6 }, (_, k) => ({
      cx: c[0],
      cy: c[1],
      r: 10 + (k % 3) * 3,
      k: k + j * 0.5,
      dx: 18 + k * 7,
    }))
  )
  const splashItems = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI * (0.14 + i * 0.08)
    return {
      cx: 270,
      cy: 301,
      r: 1.8 + (i % 3),
      x: `${(Math.cos(a) * (40 + i * 6)).toFixed(0)}px`,
      y: `${(Math.sin(a) * (34 + i * 5) + 22).toFixed(0)}px`,
    }
  })

  return (
    <div className="ab2-stage">
      <style>{`
        .ab2-stage { position: relative; justify-self: center; width: min(100%, 760px); }
        .ab2-stage svg { width: 100%; height: auto; display: block; overflow: visible; }
        .ab2-replay { position: absolute; right: 3%; bottom: 0; font: 700 14px 'DM Sans', sans-serif; color: #f4f5fb; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.3); border-radius: 99px; padding: 9px 18px; cursor: pointer; transition: background .2s; }
        .ab2-replay:hover { background: rgba(255,255,255,.18); }
        .w { fill: var(--w); }
        .r { fill: var(--r); }
        .g { fill: var(--g); }
        .d { fill: var(--d); }
        .l { fill: none; stroke: var(--l); stroke-width: 1; }
        .ov1 { fill: var(--ov1); }
        .ov2 { fill: var(--ov2); }
        .raw { --w:#3b4579; --r:#2b3463; --g:#18204f; --d:#202858; --l:rgba(255,255,255,.18); --ov1:url(#ab2-cyl); --ov2:url(#ab2-hs); }
        .paint { --w:url(#ab2-pw); --r:url(#ab2-pr); --g:#ffeeb5; --d:#0b1240; --l:rgba(255,255,255,.34); --ov1:url(#ab2-cyl); --ov2:url(#ab2-hs); }
        .wht { --w:#fff; --r:#fff; --g:#fff; --d:#fff; --l:none; --ov1:none; --ov2:none; }
        .ab2-smoke circle { fill: rgba(214,222,250,.5); filter: url(#ab2-bl); opacity: 0; }
        .live .ab2-smoke circle { animation: ab2-rise 6s ease-out infinite; animation-delay: calc(var(--k)*1s); }
        @keyframes ab2-rise { 0% { transform: translate(0,0) scale(.5); opacity: 0; } 15% { opacity: .5; } 100% { transform: translate(var(--dx),-130px) scale(2.8); opacity: 0; } }
        .ab2-sp circle { opacity: 0; }
        .hit .ab2-sp circle { animation: ab2-splash .9s cubic-bezier(.2,.7,.4,1) forwards; }
        @keyframes ab2-splash { 0% { transform: translate(0,0); opacity: 1; } 100% { transform: translate(var(--x),var(--y)); opacity: 0; } }
        .ab2-lit { opacity: 0; transition: opacity 1.4s; }
        .live .ab2-lit { opacity: 1; }
        .ab2-bc { opacity: 0; }
        .live .ab2-bc { animation: ab2-bk 1.8s ease-in-out infinite; }
        @keyframes ab2-bk { 0%,100% { opacity: .15; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .live .ab2-smoke circle, .live .ab2-bc { animation: none; } }
      `}</style>
      <svg
        ref={scRef}
        viewBox="0 0 640 540"
        role="img"
        aria-label="A paint tin pours paint over an INVENTO factory and the factory takes on colour"
      >
        <defs>
          <linearGradient id="ab2-pw" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="470">
            <stop offset="0" stopColor="#f57c00" />
            <stop offset=".35" stopColor="#00acc1" />
            <stop offset=".7" stopColor="#1e88e5" />
            <stop offset="1" stopColor="#8e24aa" />
          </linearGradient>
          <linearGradient id="ab2-pr" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="470">
            <stop offset="0" stopColor="#c25e00" />
            <stop offset=".35" stopColor="#00838f" />
            <stop offset=".7" stopColor="#1565c0" />
            <stop offset="1" stopColor="#6a1b9a" />
          </linearGradient>
          <linearGradient id="ab2-cyl" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".32" />
            <stop offset=".3" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".4" />
          </linearGradient>
          <linearGradient id="ab2-hs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".32" />
          </linearGradient>
          <linearGradient id="ab2-mt" x1="0" x2="1">
            <stop offset="0" stopColor="#7f87a6" />
            <stop offset=".22" stopColor="#f9faff" />
            <stop offset=".55" stopColor="#c3c8dc" />
            <stop offset="1" stopColor="#6b7290" />
          </linearGradient>
          <linearGradient id="ab2-rb" x1="0" x2="1">
            <stop offset="0" stopColor="#ff3d4f" />
            <stop offset=".25" stopColor="#ff9b1a" />
            <stop offset=".45" stopColor="#fdd835" />
            <stop offset=".65" stopColor="#35c46a" />
            <stop offset=".85" stopColor="#3d7bff" />
            <stop offset="1" stopColor="#a54dff" />
          </linearGradient>
          <linearGradient id="ab2-fl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".2" />
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id="ab2-gt" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".5" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ab2-rfg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".4" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="ab2-gl">
            <stop offset="0" stopColor="#ffc766" stopOpacity=".8" />
            <stop offset="1" stopColor="#ffc766" stopOpacity="0" />
          </radialGradient>
          <filter id="ab2-bl" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="ab2-b2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <mask id="ab2-mk" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="540">
            <path id="ab2-mp" fill="#fff" d="M0 0" />
          </mask>
          <mask id="ab2-sil" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="540">
            <use href="#ab2-fac" className="wht" />
          </mask>
          <mask id="ab2-rf" maskUnits="userSpaceOnUse" x="0" y="472" width="640" height="68">
            <rect x="0" y="472" width="640" height="68" fill="url(#ab2-rfg)" />
          </mask>
          <g id="ab2-fac" stroke="rgba(255,255,255,.09)" strokeWidth="1">
            <rect className="w" x="560" y="200" width="40" height="270" />
            <rect className="r" x="554" y="194" width="52" height="10" />
            <path className="l" d="M556 190V160M604 190V160M556 176H604" />
            <rect className="g" x="572" y="228" width="16" height="22" />
            <rect className="g" x="572" y="268" width="16" height="22" />
            <rect className="g" x="572" y="308" width="16" height="22" />
            <path className="l" d="M560 350H600M560 390H600M560 430H600" />
            <rect className="ov1" x="560" y="200" width="40" height="270" stroke="none" />
            <rect className="w" x="495" y="290" width="50" height="180" />
            <path className="r" d="M495 290Q520 262 545 290Z" />
            <path className="l" d="M495 318H545M495 346H545M495 374H545M495 402H545M495 430H545M495 458H545" />
            <rect className="ov1" x="495" y="290" width="50" height="180" stroke="none" />
            <rect className="w" x="420" y="250" width="60" height="220" />
            <path className="r" d="M420 250Q450 214 480 250Z" />
            <path className="l" d="M420 278H480M420 306H480M420 334H480M420 362H480M420 390H480M420 418H480M420 446H480" />
            <rect className="ov1" x="420" y="250" width="60" height="220" stroke="none" />
            <path className="l" d="M416 250V232M484 250V232M416 236H484" />
            <path className="l" d="M476 262V464M472 262V464" />
            <rect className="d" x="480" y="328" width="15" height="8" />
            <rect className="d" x="545" y="318" width="15" height="8" />
            <rect className="d" x="400" y="398" width="20" height="10" />
            <path className="d" d="M480 340H495V345H480Z" />
            <path className="w" d="M150 330L154 150H172L176 330Z" />
            <rect className="d" x="153" y="168" width="20" height="10" />
            <rect className="d" x="152" y="196" width="22" height="10" />
            <rect className="d" x="151" y="224" width="24" height="10" />
            <rect className="r" x="150" y="145" width="24" height="7" />
            <rect className="ov1" x="150" y="150" width="26" height="180" stroke="none" />
            <path className="w" d="M340 330L343 190H359L362 330Z" />
            <rect className="d" x="342" y="212" width="18" height="9" />
            <rect className="d" x="341" y="240" width="20" height="9" />
            <rect className="r" x="340" y="185" width="22" height="7" />
            <rect className="ov1" x="340" y="190" width="22" height="140" stroke="none" />
            <rect className="w" x="80" y="330" width="320" height="140" />
            {[340, 350, 360, 370, 380, 390, 400, 410, 420, 430, 440, 450, 460].map((k) => (
              <path key={k} className="l" d={`M80 ${k}H400`} />
            ))}
            {Array.from({ length: 9 }, (_, k) => (
              <rect key={k} className="r" x={78 + k * 40} y={330} width={5} height={140} opacity={0.55} stroke="none" />
            ))}
            {sawtoothIndices.map((i) => {
              const x = 80 + 80 * i
              return (
                <g key={i}>
                  <path className="r" d={`M${x} 330L${x} 292L${x + 80} 330Z`} />
                  <path className="l" d={`M${x + 8} 326L${x + 8} 304M${x + 22} 326L${x + 22} 314M${x + 36} 326L${x + 36} 320`} />
                  <rect className="g" x={x} y={298} width={7} height={32} />
                  <ellipse className="d" cx={x + 44} cy={309} rx={6} ry={4.5} />
                </g>
              )
            })}
            {windowIndices.map((i) => {
              const wx = 98 + i * 38
              return (
                <g key={i}>
                  <rect className="g" x={wx} y={358} width={26} height={22} />
                  <path className="l" d={`M${wx + 13} 358V380M${wx} 369H${wx + 26}`} />
                </g>
              )
            })}
            <rect className="r" x="112" y="414" width="248" height="5" stroke="none" />
            {[120, 210, 300].map((x) => (
              <g key={x}>
                <rect className="d" x={x} y={422} width={52} height={48} />
                {[428, 434, 440, 446, 452, 458, 464].map((y) => (
                  <path key={y} className="l" d={`M${x} ${y}H${x + 52}`} />
                ))}
              </g>
            ))}
            <rect className="w" x="20" y="370" width="60" height="100" />
            <rect className="r" x="16" y="365" width="68" height="7" />
            <rect className="d" x="34" y="420" width="32" height="50" />
            <rect className="g" x="30" y="388" width="14" height="14" />
            <rect className="g" x="54" y="388" width="14" height="14" />
            <rect className="d" x="30" y="354" width="12" height="11" />
            <rect className="d" x="52" y="350" width="12" height="15" />
            <rect className="ov2" x="20" y="370" width="60" height="100" stroke="none" />
            <rect className="ov2" x="80" y="330" width="320" height="140" stroke="none" />
          </g>
        </defs>

        <g>
          {bgRects.map((b, i) => (
            <rect key={i} x={b.x} y={470 - b.bh} width={50} height={b.bh} fill="rgba(90,110,190,.13)" />
          ))}
          <rect x="40" y="300" width="9" height="170" fill="rgba(90,110,190,.13)" />
          <rect x="470" y="330" width="9" height="140" fill="rgba(90,110,190,.13)" />
        </g>

        <ellipse cx="320" cy="420" rx="330" ry="120" fill="rgba(80,110,255,.07)" />
        <ellipse cx="300" cy="474" rx="310" ry="12" fill="rgba(0,0,0,.45)" />
        <ellipse id="ab2-glow" cx="300" cy="390" rx="310" ry="170" fill="url(#ab2-gl)" opacity="0" />

        <g mask="url(#ab2-rf)" opacity=".5">
          <g transform="translate(0 942) scale(1 -1)">
            <use href="#ab2-fac" className="raw" />
            <g mask="url(#ab2-mk)">
              <use href="#ab2-fac" className="paint" />
            </g>
          </g>
        </g>

        <use href="#ab2-fac" className="raw" />
        <g mask="url(#ab2-mk)">
          <use href="#ab2-fac" className="paint" />
          <g className="ab2-lit">
            {windowIndices.map((i) => {
              const wx = 98 + i * 38
              return (
                <g key={i}>
                  <rect x={wx - 2} y={356} width={30} height={26} rx={3} fill="#ffd987" opacity={0.55} filter="url(#ab2-b2)" />
                  <rect x={wx} y={358} width={26} height={22} fill="#ffe7a8" />
                  <path d={`M${wx + 13} 358V380M${wx} 369H${wx + 26}`} stroke="#c98a2a" strokeWidth={1} />
                </g>
              )
            })}
          </g>
          <text x="240" y="408" textAnchor="middle" fontFamily="DM Sans,sans-serif" fontWeight="800" fontSize="19" letterSpacing="14" fill="#0b1240">
            INVENTO
          </text>
          <rect x="132" y="413" width="216" height="2.5" fill="url(#ab2-rb)" />
          <g mask="url(#ab2-sil)">
            <rect x="0" y="140" width="640" height="340" fill="url(#ab2-fl)" />
            <rect id="ab2-gs" x="-200" y="140" width="130" height="340" fill="url(#ab2-gt)" transform="skewX(-18)" />
          </g>
        </g>

        <path id="ab2-e2" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="7" strokeLinecap="round" filter="url(#ab2-b2)" d="M0 0" />
        <path id="ab2-ed" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" d="M0 0" />
        <path id="ab2-bd" fill="url(#ab2-pw)" d="M0 0" />
        <path id="ab2-bh" fill="#fff" fillOpacity=".7" d="M0 0" />
        <rect x="0" y="470" width="640" height="1.5" fill="rgba(255,255,255,.3)" />
        <circle className="ab2-bc" cx="163" cy="141" r="3.2" fill="#ff3d4f" />
        <circle className="ab2-bc" cx="351" cy="181" r="3.2" fill="#ff3d4f" />

        <g className="ab2-smoke">
          {smokeItems.map((s, i) => (
            <circle
              key={i}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              style={{ '--k': s.k, '--dx': `${s.dx}px` } as React.CSSProperties}
            />
          ))}
        </g>

        <ellipse id="ab2-pd" cx="270" cy="302" rx="0" ry="0" fill="#ff8f1a" />
        <ellipse id="ab2-pdh" cx="266" cy="300" rx="0" ry="0" fill="#fff" fillOpacity=".45" />
        <path id="ab2-sd" pathLength="1" fill="none" stroke="rgba(0,0,0,.3)" strokeLinecap="round" opacity="0" d="M0 0" />
        <path id="ab2-st" pathLength="1" fill="none" stroke="#ff8f1a" strokeLinecap="round" opacity="0" d="M0 0" />
        <path id="ab2-sh" pathLength="1" fill="none" stroke="#fff" strokeOpacity=".55" strokeLinecap="round" opacity="0" d="M0 0" />

        <g className="ab2-sp">
          {splashItems.map((p, i) => (
            <circle
              key={i}
              cx={p.cx}
              cy={p.cy - 2}
              r={p.r}
              fill="#ff9b1a"
              style={{ '--x': p.x, '--y': p.y } as React.CSSProperties}
            />
          ))}
        </g>

        <g id="ab2-can" opacity="0">
          <rect x="-68" y="-52" width="8" height="16" rx="3" fill="#8a91ad" />
          <rect x="60" y="-52" width="8" height="16" rx="3" fill="#8a91ad" />
          <rect x="-62" y="-72" width="124" height="144" rx="5" fill="url(#ab2-mt)" />
          <rect x="-62" y="-30" width="124" height="72" fill="#0b1240" />
          <rect x="-62" y="-30" width="124" height="2.5" fill="#ffb300" />
          <rect x="-62" y="8" width="124" height="6" fill="url(#ab2-rb)" />
          <text x="0" y="-5" textAnchor="middle" fontFamily="DM Sans,sans-serif" fontWeight="800" fontSize="20" letterSpacing="3" fill="#fff">
            INVENTO
          </text>
          <text x="0" y="28" textAnchor="middle" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="7.5" letterSpacing="1.6" fill="#cfd4ee">
            ACRYLIC WALL PAINT
          </text>
          <text x="0" y="38" textAnchor="middle" fontFamily="DM Sans,sans-serif" fontWeight="500" fontSize="6" letterSpacing="1.2" fill="#8f98c8">
            INTERIOR · EXTERIOR · 20 L
          </text>
          <rect x="-62" y="-60" width="124" height="3" fill="rgba(0,0,0,.22)" />
          <rect x="-62" y="-57" width="124" height="1.5" fill="rgba(255,255,255,.5)" />
          <rect x="-62" y="55" width="124" height="3" fill="rgba(0,0,0,.22)" />
          <rect x="-62" y="58" width="124" height="1.5" fill="rgba(255,255,255,.5)" />
          <rect x="-62" y="-72" width="124" height="144" rx="5" fill="url(#ab2-cyl)" />
          <rect x="-48" y="-66" width="8" height="132" rx="4" fill="#fff" opacity=".4" />
          <ellipse cx="0" cy="-72" rx="62" ry="14" fill="url(#ab2-mt)" />
          <ellipse cx="0" cy="-72" rx="55" ry="10" fill="#12163a" />
          <ellipse id="ab2-pnt" cx="0" cy="-71" rx="53" ry="9" fill="#ff8f1a" />
          <ellipse cx="-16" cy="-73" rx="20" ry="2.4" fill="#fff" fillOpacity=".4" />
          <path id="ab2-sm2" d="M-60 -70q-9 26 3 36q10 4 9 -36z" fill="#ff8f1a" />
          <path d="M-56 -66q-3 14 0 20" stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
