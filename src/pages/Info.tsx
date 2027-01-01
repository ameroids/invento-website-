import { useEffect, useRef, useState } from 'react'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'tin-fill': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        progress?: string
        track?: string
        src?: string
      }
    }
  }
}
import { Link } from 'react-router-dom'
import AboutHeroCanvas from '../components/AboutHeroCanvas'
import DiscoveringLiquids from '../components/DiscoveringLiquids'
import { ShieldCheck, Sparkles, Users, Factory, ArrowRight, Target, Building2, Layers, MapPin, Map, Truck, Store, Droplets, PaintRoller, Shield, FlaskConical, Rocket } from 'lucide-react'
import { SITE } from '../data/categories'
import { Customer } from '../data/products'
import { waLink, generalMessage } from '../utils/whatsapp'
const Page = ({ t, children }: { t: string; children: React.ReactNode }) => { document.title = `${t} | INVENTO Coats`; return <div className="wrap sec info"><h1 className="h1s">{t}</h1>{children}</div> }
const RINGS = [
  { key: 'prod', num: '10M+', label: 'Litres Annual Production', pct: 0.92, color: '#fb8c00' },
  { key: 'dealers', num: '10,000+', label: 'Retail Dealers', pct: 0.86, color: '#d81b60' },
  { key: 'dist', num: '60+', label: 'Districts Covered', pct: 0.78, color: '#1e88e5' },
  { key: 'cats', num: '26', label: 'Product Categories', pct: 0.7, color: '#43a047' },
  { key: 'distrib', num: '25+', label: 'Authorized Distributors', pct: 0.62, color: '#8e24aa' },
  { key: 'states', num: '6+', label: 'States Presence', pct: 0.54, color: '#00acc1' },
  { key: 'mfg', num: '3', label: 'Mfg. Facilities', pct: 0.44, color: '#fdd835' },
]

function FactsFigures() {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [activeKey, setActiveKey] = useState<string>('prod')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const active = RINGS.find((r) => r.key === activeKey) || RINGS[0]

  return (
    <section ref={ref} className="wrap sec" style={{ paddingTop: 10 }}>
      <span className="tag">Facts &amp; Figures</span>
      <h2>INVENTO at a Glance.</h2>

      <div
        style={{
          marginTop: 22,
          padding: '34px 30px',
          borderRadius: 28,
          background: 'radial-gradient(circle at 22% 50%, #162b5c 0%, #091530 62%, #060e20 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 24px 54px rgba(7, 17, 38, 0.22)',
          color: '#f4f7fb',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          alignItems: 'center',
          gap: 36,
        }}
      >
        {/* Interactive Concentric Paint-Arc Radial Chart */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 360, margin: '0 auto', aspectRatio: '1 / 1' }}>
          <svg viewBox="0 0 360 360" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
            {RINGS.map((r, i) => {
              const radius = 158 - i * 16
              const circumference = 2 * Math.PI * radius
              const isAct = activeKey === r.key
              const dashOffset = inView ? circumference * (1 - r.pct) : circumference
              return (
                <g
                  key={r.key}
                  onMouseEnter={() => setActiveKey(r.key)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx="180"
                    cy="180"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth={isAct ? 11 : 8}
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r={radius}
                    fill="none"
                    stroke={r.color}
                    strokeWidth={isAct ? 11 : 8}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    opacity={isAct ? 1 : 0.6}
                    style={{
                      transition: `stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${i * 90}ms, stroke-width 0.25s ease, opacity 0.25s ease`,
                      filter: isAct ? `drop-shadow(0 0 10px ${r.color})` : 'none',
                    }}
                  />
                </g>
              )
            })}
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              textAlign: 'center',
              padding: 36,
            }}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2.2rem, 4vw, 2.9rem)',
                fontWeight: 800,
                lineHeight: 1,
                color: active.color,
                transition: 'color 0.25s ease',
              }}
            >
              {active.num}
            </span>
            <span
              style={{
                marginTop: 6,
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#cbd5e1',
                maxWidth: 120,
              }}
            >
              {active.label}
            </span>
          </div>
        </div>

        {/* Right Side: Interactive Legend + Core Pillars */}
        <div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(229, 57, 53, 0.16)',
                border: '1px solid rgba(229, 57, 53, 0.45)',
                color: '#ff8a80',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
              }}
            >
              1 OBJECTIVE
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(251, 140, 0, 0.16)',
                border: '1px solid rgba(251, 140, 0, 0.45)',
                color: '#ffd180',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
              }}
            >
              2 COMPANIES
            </span>
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            {RINGS.map((r) => {
              const isAct = activeKey === r.key
              return (
                <button
                  key={r.key}
                  type="button"
                  onMouseEnter={() => setActiveKey(r.key)}
                  onClick={() => setActiveKey(r.key)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 14,
                    border: `1px solid ${isAct ? r.color : 'rgba(255,255,255,0.08)'}`,
                    background: isAct ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.03)',
                    color: '#f4f7fb',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: r.color,
                        boxShadow: isAct ? `0 0 10px ${r.color}` : 'none',
                      }}
                    />
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: isAct ? '#ffffff' : '#cbd5e1' }}>
                      {r.label}
                    </span>
                  </span>
                  <span style={{ fontSize: '0.92rem', fontWeight: 800, color: isAct ? r.color : '#e2e8f0' }}>
                    {r.num}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

const TIMELINE = [
  { yr: '2002', title: 'Foundation · Amravati', color: '#e53935', Icon: Factory },
  { yr: '2008', title: 'Enamels & Wood Finishes', color: '#fb8c00', Icon: PaintRoller },
  { yr: '2015', title: 'Waterproofing & Emulsions', color: '#00acc1', Icon: Shield },
  { yr: '2022', title: 'THIN-OL® Pro-Line', color: '#1e88e5', Icon: FlaskConical },
  { yr: '2027', title: 'Pan-India Expansion', color: '#8e24aa', Icon: Rocket },
]

function JourneyTimeline() {
  const ref = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.25
      const p = (start - rect.top) / (start - end + rect.height * 0.35)
      setProgress(Math.max(0, Math.min(1, p)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className="wrap sec" style={{ paddingTop: 10 }}>
      <span className="tag">2002 – 2027 · Our Journey</span>
      <h2>25 Years of Milestones.</h2>

      <div className="jt-wrap">
        <div className="jt-track-h" aria-hidden="true">
          <div className="jt-fill-h" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="jt-track-v" aria-hidden="true">
          <div className="jt-fill-v" style={{ height: `${progress * 100}%` }} />
        </div>

        {TIMELINE.map((m, i) => {
          const threshold = i / (TIMELINE.length - 1)
          const active = progress >= threshold - 0.08
          const Icon = m.Icon
          return (
            <div key={m.yr} className={`jt-item ${active ? 'on' : ''}`}>
              <div
                className="jt-dot"
                style={{
                  background: active ? m.color : '#e2e8f0',
                  boxShadow: active ? `0 10px 24px ${m.color}44` : 'none',
                }}
              >
                <Icon size={22} />
              </div>
              <div className="jt-meta">
                <span className="jt-yr">{m.yr}</span>
                <div className="jt-title">{m.title}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export const About = () => {
  document.title = 'About INVENTO | INVENTO Coats'
  const [actPanel, setActPanel] = useState(0)
  const [heroProgress, setHeroProgress] = useState(0)
  const heroWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const el = heroWrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) {
        setHeroProgress(1)
        return
      }
      const p = Math.max(0, Math.min(1, -rect.top / total))
      setHeroProgress(p)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const values = [
    { n: '01', title: 'Quality', color: '#e53935', desc: 'Coating that performs consistently, batch after batch and coat after coat.' },
    { n: '02', title: 'Innovation', color: '#fb8c00', desc: 'Formulations that keep evolving, so surfaces stay protected and spaces look their best.' },
    { n: '03', title: 'Reliability', color: '#00acc1', desc: 'Products and supply you can plan a project around, every time.' },
    { n: '04', title: 'Operational discipline', color: '#1e88e5', desc: 'Process-led manufacturing, from raw material to the finished can.' },
  ]
  const founders = [
    { name: 'Sumit Khandelwal', role: 'Founder & Managing Director', img: '/images/founder-1.jpg', color: '#e53935', rot: '-2deg' },
  ]
  return (
    <>
      <div ref={heroWrapRef} className="ab-hero-scroll">
        <section className="ab-hero">
          <div className="ab-blob b1" /><div className="ab-blob b2" /><div className="ab-blob b3" />
          <div className="wrap ab-hero-grid" style={{ position: 'relative' }}>
            <div>
              <h1 className="ab-h1">
                <small>About</small>
                <span className="ab-paint">INVENTO<b>INVENTO</b></span>
              </h1>
              <p className="lead" style={{ color: '#cbd5e1', maxWidth: 640 }}>
                <strong style={{ color: '#fb8c00' }}>INVENTO Coats</strong> is a paints and coating solutions brand manufactured by {SITE.maker}, Amravati. We focus on quality, innovation, reliability and operational discipline.
              </p>
            </div>
            <div className="ab-hero-art">
              <AboutHeroCanvas progress={heroProgress} />
            </div>
          </div>
          <div className="hero2-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path fill="#f4f7fb" d="M0 44C120 8 240 0 360 16c140 20 190 54 340 54s220-44 360-55c130-9 250 12 380 36v29H0z" />
            </svg>
          </div>
        </section>
      </div>

      <section className="wrap sec">
        <span className="tag">What we stand for</span>
        <h2>Four things we never compromise on.</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 18,
            marginTop: 24,
          }}
        >
          {values.map((v, i) => {
            const Icon = [ShieldCheck, Sparkles, Users, Factory][i] || ShieldCheck
            return (
              <div
                key={v.n}
                className="ab-val-card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '26px 22px',
                  borderRadius: 24,
                  background: `linear-gradient(145deg, ${v.color} 0%, #091530 135%)`,
                  color: '#ffffff',
                  boxShadow: `0 16px 34px ${v.color}33`,
                  minHeight: 196,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: -12,
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '5.5rem',
                    fontWeight: 900,
                    lineHeight: 1,
                    color: 'rgba(255, 255, 255, 0.14)',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  {v.n}
                </span>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(6px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={22} color="#ffffff" />
                </div>
                <div style={{ marginTop: 18, position: 'relative', zIndex: 1 }}>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.2rem', color: '#ffffff' }}>{v.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.88)' }}>
                    {v.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <span className="tag">Founder</span>
          <h2>The mind behind INVENTO.</h2>
        </div>

        {founders.map((f) => (
          <div
            key={f.name}
            style={{
              position: 'relative',
              overflow: 'hidden',
              maxWidth: 860,
              margin: '0 auto',
              padding: '32px',
              borderRadius: 28,
              background:
                'radial-gradient(60% 90% at 15% 20%, rgba(251, 140, 0, 0.2), transparent 60%), radial-gradient(60% 90% at 90% 80%, rgba(0, 172, 193, 0.18), transparent 60%), linear-gradient(135deg, #071126 0%, #0d1c3d 60%, #162447 100%)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 24px 54px rgba(7, 17, 38, 0.24)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              alignItems: 'center',
              gap: 32,
              color: '#f4f7fb',
            }}
          >
            {/* Gradient-framed Portrait */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  padding: 4,
                  borderRadius: 24,
                  background: 'linear-gradient(135deg, #fb8c00 0%, #e53935 50%, #00acc1 100%)',
                  boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
                  maxWidth: 280,
                  width: '100%',
                }}
              >
                <img
                  src={f.img}
                  alt={f.name}
                  loading="eager"
                  decoding="sync"
                  style={{
                    width: '100%',
                    aspectRatio: '4 / 5',
                    objectFit: 'cover',
                    objectPosition: '50% 15%',
                    borderRadius: 20,
                    display: 'block',
                  }}
                />
              </div>
            </div>

            {/* Founder Bio Spotlight */}
            <div style={{ textAlign: 'left' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '5px 14px',
                  borderRadius: 999,
                  background: 'rgba(251, 140, 0, 0.18)',
                  border: '1px solid rgba(251, 140, 0, 0.45)',
                  color: '#ffd180',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 14,
                }}
              >
                {f.role}
              </span>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: '#ffffff',
                }}
              >
                {f.name}
              </h3>
              <p
                style={{
                  margin: '14px 0 22px',
                  fontSize: '0.98rem',
                  lineHeight: 1.65,
                  color: '#cbd5e1',
                  fontStyle: 'italic',
                }}
              >
                “One objective: process discipline, consistent quality, and coatings that earn dealer and painter trust—batch after batch.”
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {['25+ Years Journey', 'GOPI INDUSTRIES', 'Amravati'].map((pill) => (
                  <span
                    key={pill}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      color: '#f1f5f9',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <FactsFigures />
      <JourneyTimeline />

      <section className="wrap sec">
        <div className="ab-made">
          <div className="ab-card">
            <img
              src="/images/products/apple-infinity-enamel.jpg"
              alt="INVENTO Paints Manufacturing"
              className="ab-made-img"
              style={{ objectFit: 'contain', background: '#ffffff' }}
            />
            <h3 style={{ marginTop: 18 }}>Manufactured by {SITE.maker}</h3>
            <p className="mut" style={{ lineHeight: 1.7 }}>
              From high-opacity acrylic emulsions and functional wall paints to primers, wood finishes, and industrial thinners, every product reflects our commitment to process discipline.
            </p>
            <div className="row">
              <Link to="/products" className="btn spectrum">Explore Products <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div
            className="ab-card ab-addr"
            style={{
              background: 'linear-gradient(135deg, #071126 0%, #0d1c3d 65%, #162447 100%)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <img
              src="/images/gopi-logo.jpg"
              alt="GOPI INDUSTRIES logo"
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                objectFit: 'cover',
                background: '#ffffff',
                marginBottom: 16,
                boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
              }}
            />
            <small>Manufacturing &amp; Head Office</small>
            <h3>{SITE.maker}</h3>
            <p>{SITE.address}</p>
            <div className="ab-road"><i /></div>
            <small style={{ marginTop: 14, opacity: 0.75 }}>Inventing Tomorrow, Today!</small>
          </div>
        </div>
      </section>
    </>
  )
}
export const Industries = () => <Page t="Industries and applications"><ul className="plain"><li>Construction and infrastructure</li><li>Residential and commercial spaces</li><li>Industrial applications</li><li>Furniture and woodworking</li><li>Surface maintenance and protection</li></ul></Page>
export const Manufacturing = () => {
  document.title = 'Manufacturing | INVENTO Coats'
  const [stage, setStage] = useState(0)

  const stages = [
    { n: '01', title: 'Raw materials', color: '#e53935', fillY: 205, desc: 'Pigments, resins and additives are selected and checked before they go into production.' },
    { n: '02', title: 'Dispersion & mixing', color: '#fb8c00', fillY: 140, desc: 'The ingredients are blended and ground into a smooth, uniform base.' },
    { n: '03', title: 'Colour matching', color: '#00acc1', fillY: 75, desc: 'Shades are matched to the standard so every batch looks the same as the last.' },
    { n: '04', title: 'Quality checks', color: '#1e88e5', fillY: 12, desc: 'Samples are tested for consistency before a batch is approved.' },
  ]

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.mfg-st'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx)
            if (!Number.isNaN(idx)) setStage(idx)
          }
        })
      },
      { threshold: 0.55 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const active = stages[stage]

  return (
    <>
      <section className="ab-hero">
        <div className="ab-blob b1" /><div className="ab-blob b2" /><div className="ab-blob b3" />
        <div className="wrap" style={{ position: 'relative' }}>
          <span className="tag" style={{ color: '#fb8c00' }}>Manufacturing</span>
          <h1 className="ct-h1">
            PRECISION IN
            <br />
            <em>EVERY PROCESS.</em>
          </h1>
          <p className="lead" style={{ color: '#cbd5e1', maxWidth: 600 }}>
            We aim for process discipline, consistent products and continuous improvement, with customer satisfaction as the measure.
          </p>
        </div>
        <div className="hero2-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path fill="#f4f7fb" d="M0 44C120 8 240 0 360 16c140 20 190 54 340 54s220-44 360-55c130-9 250 12 380 36v29H0z" />
          </svg>
        </div>
      </section>

      <section className="wrap sec">
        <span className="tag">From raw material to finished can</span>
        <h2>Watch a batch come to life.</h2>
        <p className="lead">Scroll through the stages. The tank fills, and the colour changes, as each step is completed.</p>

        <div id="mfg-process" className="mfg-proc">
          <div className="mfg-can">
            <tin-fill
              src="/tin.webp"
              track="#mfg-process"
              style={{ display: 'block', width: '100%', maxWidth: 320, minHeight: 320, margin: '0 auto' }}
            />
            <div className="mfg-lbl" style={{ color: active.color }}>
              Stage {active.n} · {active.title}
            </div>
          </div>

          <div className="mfg-steps">
            {stages.map((s, i) => (
              <div
                key={s.n}
                data-idx={i}
                className={`mfg-st ${stage === i ? 'on' : ''}`}
                style={{ '--sc': s.color } as React.CSSProperties}
                onClick={() => setStage(i)}
              >
                <div className="mfg-n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 10 }}>
        <span className="tag">Inside GOPI INDUSTRIES · Amravati</span>
        <h2>Production, quality testing, packaging &amp; dispatching.</h2>
        <div className="mfg-gallery">
          {[
            { img: '/images/facility/mto-repacking-station.jpg', title: 'MTO Repacking & Filling', sub: 'Dedicated solvent drum filling & packing line' },
            { img: '/images/facility/unit-entrance.jpg', title: 'GOPI INDUSTRIES Entrance', sub: 'Main office & welcome facade, Amravati' },
            { img: '/images/facility/unit-exterior.jpg', title: 'Manufacturing Campus', sub: 'MIDC Area facility surrounded by greenery' },
            { img: '/images/facility/invento-office.jpg', title: 'INVENTO Brand Studio', sub: 'Executive cabin & client meeting lounge' },
            { img: '/images/facility/reception-wall.jpg', title: 'Reception & Showcase Wall', sub: 'Complete range of INVENTO & Apple products' },
          ].map((g) => (
            <div key={g.title} className="mfg-gcard">
              <img
                src={g.img}
                alt={g.title}
                loading="lazy"
                style={{ objectFit: 'cover', background: '#f4f7fb' }}
              />
              <div className="mfg-gbody">
                <h4>{g.title}</h4>
                <p>{g.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mfg-trust">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img
              src="/images/gopi-logo.jpg"
              alt="GOPI INDUSTRIES logo"
              style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', background: '#fff', flexShrink: 0 }}
            />
            <div>
              <small>MANUFACTURER</small>
              <strong>{SITE.maker}</strong>
            </div>
          </div>
          <div>
            <small>PLANT LOCATION</small>
            <strong>{SITE.address}</strong>
          </div>
          <div>
            <small>QUALITY STANDARD</small>
            <strong>ISO-Aligned Batch QC</strong>
          </div>
          <div>
            <small>DIRECT DESK</small>
            <strong>{SITE.whatsappDisplay}</strong>
          </div>
        </div>
      </section>
    </>
  )
}
export function Contact() {
  document.title = 'Contact | INVENTO Coats'
  const [c, setC] = useState<Customer>({})
  const [who, setWho] = useState('')
  const [ac, setAc] = useState('#e53935')
  const [err, setErr] = useState('')

  const roles = [
    { label: 'Home owner', color: '#e53935' },
    { label: 'Dealer', color: '#fb8c00' },
    { label: 'Distributor', color: '#00acc1' },
    { label: 'Contractor', color: '#1e88e5' },
    { label: 'Industrial buyer', color: '#8e24aa' },
  ]

  const drips = Array.from({ length: 18 }, (_, i) => ({
    left: `${2 + i * 5.4}%`,
    width: `${10 + (i % 4) * 3}px`,
    h: `${22 + ((i * 19) % 58)}px`,
    delay: `${0.15 + (i % 5) * 0.22}s`,
    bg: i % 3 === 0 ? roles[i % roles.length].color : '#071126',
  }))

  const handleSend = () => {
    if (!c.name?.trim() && !c.contact?.trim() && !c.message?.trim()) {
      setErr('Please enter your name, contact number, or a message.')
      return
    }
    setErr('')
    const text = [
      who && `Role: ${who}`,
      c.name && `Name: ${c.name}`,
      c.contact && `Contact: ${c.contact}`,
      c.message,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(generalMessage(text || undefined)), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="ct-hero">
        <div className="ab-blob b1" /><div className="ab-blob b2" /><div className="ab-blob b3" />
        <div className="wrap" style={{ position: 'relative' }}>
          <h1 className="ct-h1">
            Discovering
            <br />
            <em>liquids......</em>
          </h1>
          <p className="lead" style={{ color: '#cbd5e1', maxWidth: 560 }}>
            Tell us what you’re painting, protecting or building. We’ll reply on WhatsApp.
          </p>
          <div style={{ marginTop: 18 }}>
            <a
              href="tel:+918552813000"
              className="btn spectrum"
              style={{ fontWeight: 800, fontSize: '1rem', padding: '12px 24px' }}
            >
              Dealer Helpline: 85528 13000
            </a>
          </div>
        </div>
        <div className="ct-drips" aria-hidden="true">
          {drips.map((d, i) => (
            <i
              key={i}
              style={{
                left: d.left,
                width: d.width,
                '--h': d.h,
                animationDelay: d.delay,
                background: d.bg,
              } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="ct-band" />
      </section>

      <section className="wrap ct-main" style={{ '--ac': ac } as React.CSSProperties}>
        <div className="ct-info">
          <div className="ct-ic" style={{ '--c': '#e53935' } as React.CSSProperties}>
            <div className="ct-ico">📍</div>
            <div><small>Visit us</small><b>{SITE.address}</b></div>
          </div>
          <a className="ct-ic" href={`mailto:${SITE.email}`} style={{ '--c': '#fb8c00' } as React.CSSProperties}>
            <div className="ct-ico">✉️</div>
            <div><small>Email</small><b>{SITE.email}</b></div>
          </a>
          <a className="ct-ic" href={waLink(generalMessage())} target="_blank" rel="noreferrer" style={{ '--c': '#00acc1' } as React.CSSProperties}>
            <div className="ct-ico">💬</div>
            <div><small>WhatsApp</small><b>{SITE.whatsappDisplay}</b></div>
          </a>
        </div>

        <div className="ct-form">
          <h2>Send us a message</h2>
          <p className="mut" style={{ marginBottom: 20 }}>It opens WhatsApp with your message ready to send.</p>

          <div className="ct-who">
            <span className="ct-who-lbl">I am a</span>
            {roles.map((r) => (
              <button
                key={r.label}
                type="button"
                className={who === r.label ? 'on' : ''}
                style={{ '--c': r.color } as React.CSSProperties}
                onClick={() => {
                  const next = who === r.label ? '' : r.label
                  setWho(next)
                  setAc(next ? r.color : '#e53935')
                }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="ct-row">
            <div className="ct-f">
              <input id="ct-name" placeholder=" " value={c.name ?? ''} onChange={(e) => setC({ ...c, name: e.target.value })} />
              <label htmlFor="ct-name">Name</label>
            </div>
            <div className="ct-f">
              <input id="ct-phone" placeholder=" " inputMode="tel" value={c.contact ?? ''} onChange={(e) => setC({ ...c, contact: e.target.value })} />
              <label htmlFor="ct-phone">Contact number</label>
            </div>
          </div>

          <div className="ct-f">
            <textarea id="ct-msg" placeholder=" " value={c.message ?? ''} onChange={(e) => setC({ ...c, message: e.target.value })} />
            <label htmlFor="ct-msg">Message</label>
          </div>

          {err && <div className="err" style={{ marginBottom: 10 }}>{err}</div>}
          <button type="button" className="ct-send" onClick={handleSend}>
            Send on WhatsApp →
          </button>
          <p className="mut" style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: 12 }}>
            Your details go straight to WhatsApp. Nothing is stored on this page.
          </p>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 10 }}>
        <span className="tag">Dedicated Enquiries</span>
        <h2>Choose your journey with INVENTO.</h2>
        <div className="ct-journeys">
          <form
            className="ct-jcard"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const msg = `Dealer Partnership Enquiry\nName & Firm: ${fd.get('firm')}\nTerritory: ${fd.get('territory')}\nBusiness Type: ${fd.get('btype')}`
              window.open(waLink(msg), '_blank', 'noopener,noreferrer')
            }}
          >
            <h3>Become an INVENTO Dealer</h3>
            <p>Partner with us for retail distribution in your city or region.</p>
            <input name="firm" type="text" placeholder="Your Name & Firm" required />
            <input name="territory" type="text" placeholder="City / Territory" required />
            <select name="btype" defaultValue="Paint & Hardware Store" required>
              <option>Paint &amp; Hardware Store</option>
              <option>Regional Distributor</option>
              <option>Building Material Supplier</option>
            </select>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Apply on WhatsApp →
            </button>
          </form>

          <form
            className="ct-jcard"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const msg = `Industrial / Bulk Enquiry\nProduct: ${fd.get('product')}\nEstimated Volume: ${fd.get('volume')}\nDelivery Location: ${fd.get('location')}`
              window.open(waLink(msg), '_blank', 'noopener,noreferrer')
            }}
          >
            <h3>Industrial &amp; Bulk Enquiries</h3>
            <p>Direct supply for factories, OEMs, and large projects.</p>
            <input name="product" type="text" placeholder="Product (e.g. THIN-OL, Primer)" required />
            <input name="volume" type="text" placeholder="Estimated Volume (e.g. 500 L)" required />
            <input name="location" type="text" placeholder="Delivery Location" required />
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Request Quote on WhatsApp →
            </button>
          </form>

          <form
            className="ct-jcard"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const msg = `Supplier Registration\nCompany: ${fd.get('company')}\nCategory: ${fd.get('category')}\nCity: ${fd.get('city')}`
              window.open(waLink(msg), '_blank', 'noopener,noreferrer')
            }}
          >
            <h3>Supplier Registration</h3>
            <p>Supply raw materials, resins, pigments, or packaging.</p>
            <input name="company" type="text" placeholder="Company Name" required />
            <select name="category" defaultValue="Raw Materials & Solvents" required>
              <option>Raw Materials &amp; Solvents</option>
              <option>Pigments &amp; Resins</option>
              <option>Cans, Bottles &amp; Packaging</option>
              <option>Logistics &amp; Machinery</option>
            </select>
            <input name="city" type="text" placeholder="City / State" required />
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Register on WhatsApp →
            </button>
          </form>

          <form
            className="ct-jcard"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const msg = `Career Application\nName: ${fd.get('name')}\nOpening: ${fd.get('role')}\nResume / Experience: ${fd.get('exp')}`
              window.open(waLink(msg), '_blank', 'noopener,noreferrer')
            }}
          >
            <h3>Careers at INVENTO</h3>
            <p>Join our manufacturing, R&amp;D, quality, or sales teams.</p>
            <input name="name" type="text" placeholder="Full Name" required />
            <select name="role" defaultValue="Production & Plant Operations" required>
              <option>Production &amp; Plant Operations</option>
              <option>Quality &amp; Lab Testing</option>
              <option>Territory Sales &amp; Distribution</option>
              <option>Packaging &amp; Dispatch</option>
            </select>
            <input name="exp" type="text" placeholder="Experience / Resume Link" required />
            <div className="row" style={{ gap: 8 }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                WhatsApp
              </button>
              <a
                className="btn ghost"
                style={{ flex: 1, justifyContent: 'center' }}
                href={`mailto:${SITE.email}?subject=${encodeURIComponent('Career Application – INVENTO Coats')}`}
              >
                Email
              </a>
            </div>
          </form>
        </div>
      </section>

      <DiscoveringLiquids />
    </>
  )
}

export const PrivacyPolicy = () => (
  <Page t="Privacy Policy">
    <p className="lead">
      {SITE.brand} (manufactured by {SITE.maker}) respects your privacy and is committed to protecting the personal information you share with us.
    </p>
    <h3>1. Information We Collect</h3>
    <p>
      When you submit an enquiry, request a quote, or contact us via WhatsApp or email, we may collect your name, company name, phone number, email address, city/state, and project requirements.
    </p>
    <h3>2. How We Use Your Information</h3>
    <p>
      We use your details solely to respond to product enquiries, prepare quotes, provide technical data sheets (TDS/SDS), and coordinate order or dealership support. We do not sell or rent your personal information to third parties.
    </p>
    <h3>3. Data Security &amp; Contact</h3>
    <p>
      For any privacy-related questions or to request removal of your contact details, please reach out to us at{' '}
      <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or {SITE.whatsappDisplay} ({SITE.address}).
    </p>
  </Page>
)
