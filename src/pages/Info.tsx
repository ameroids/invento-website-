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
import { ShieldCheck, Sparkles, Users, Factory, ArrowRight } from 'lucide-react'
import { SITE } from '../data/categories'
import { Customer } from '../data/products'
import { waLink, generalMessage } from '../utils/whatsapp'
const Page = ({ t, children }: { t: string; children: React.ReactNode }) => { document.title = `${t} | INVENTO Coats`; return <div className="wrap sec info"><h1 className="h1s">{t}</h1>{children}</div> }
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            marginTop: 22,
          }}
        >
          {values.map((v) => (
            <div
              key={v.n}
              className="ab-val-card"
              style={{
                padding: '20px 18px',
                borderRadius: 18,
                background: '#ffffff',
                border: '1px solid rgba(12, 29, 66, 0.1)',
                borderTop: `4px solid ${v.color}`,
                boxShadow: '0 8px 22px rgba(12, 29, 66, 0.05)',
              }}
            >
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: v.color, letterSpacing: '0.08em' }}>
                {v.n}
              </span>
              <h3 style={{ margin: '6px 0 6px', fontSize: '1.1rem', color: '#0c1d42' }}>{v.title}</h3>
              <p className="mut" style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec" style={{ textAlign: 'center', paddingTop: 10 }}>
        <span className="tag">Founder</span>
        <h2>The mind behind INVENTO.</h2>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 26 }}>
          {founders.map((f) => (
            <div
              key={f.name}
              className="ab-val-card"
              style={{
                width: '100%',
                maxWidth: 320,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#ffffff',
                border: '1px solid rgba(12, 29, 66, 0.12)',
                boxShadow: '0 18px 44px rgba(12, 29, 66, 0.1)',
                textAlign: 'center',
              }}
            >
              <div style={{ padding: 12, paddingBottom: 0 }}>
                <img
                  src={f.img}
                  alt={f.name}
                  loading="eager"
                  decoding="sync"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: 340,
                    objectFit: 'cover',
                    objectPosition: '50% 15%',
                    borderRadius: 16,
                    display: 'block',
                  }}
                />
              </div>
              <div style={{ padding: '18px 20px 22px' }}>
                <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#0c1d42' }}>{f.name}</div>
                <div style={{ fontSize: '0.86rem', color: '#64748b', marginTop: 4 }}>{f.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 10 }}>
        <span className="tag">Our Product Basket</span>
        <h2>Complete Coatings &amp; Thinning Range.</h2>
        <p className="lead" style={{ maxWidth: 660 }}>
          From next-generation thinners and architectural emulsions to wood finishes, primers, and waterproofing—engineered under one roof at {SITE.maker}.
        </p>
        <div
          style={{
            marginTop: 20,
            marginBottom: 42,
            borderRadius: 22,
            overflow: 'hidden',
            background: '#ffffff',
            border: '1px solid rgba(12, 29, 66, 0.1)',
            boxShadow: '0 14px 36px rgba(12, 29, 66, 0.08)',
          }}
        >
          <img
            src="/images/product-basket.jpg"
            alt="INVENTO Coats Complete Product Basket"
            style={{ width: '100%', maxHeight: 420, objectFit: 'cover', display: 'block' }}
          />
        </div>

        <span className="tag">2002 – 2027 · Our Journey</span>
        <h2>25 Years of GOPI INDUSTRIES — Milestones Achieved.</h2>
        <p className="lead" style={{ maxWidth: 680 }}>
          From a focused regional unit in Amravati to a full-spectrum coatings manufacturer, every step has been built on formulation discipline and dealer trust.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            marginTop: 22,
          }}
        >
          {[
            { yr: '2002', color: '#e53935', title: 'Foundation in Amravati', desc: 'GOPI INDUSTRIES established at MIDC Area, Amravati with a focus on high-purity thinners and industrial solvents.' },
            { yr: '2008', color: '#fb8c00', title: 'Enamels & Wood Finishes', desc: 'Expanded into synthetic enamels, oil primers, and A-1 French Polish for regional dealers and contractors.' },
            { yr: '2015', color: '#00acc1', title: 'Architectural & Waterproofing', desc: 'Launched acrylic emulsions, distempers, wall putty, and elastomeric waterproofing solutions.' },
            { yr: '2022', color: '#1e88e5', title: 'THIN-OL® & Pro-Line Series', desc: 'Introduced THIN-OL® ICM+ and Gloss Enhancer™ technology—setting a new benchmark for low-odour thinning.' },
            { yr: '2027', color: '#8e24aa', title: 'INVENTO Coats Pan-India', desc: 'Scaling THINOL GREEN™ and the 27+ product INVENTO universe across industrial and architectural markets.' },
          ].map((m) => (
            <div
              key={m.yr}
              className="ab-val-card"
              style={{
                padding: '22px 18px',
                borderRadius: 18,
                background: '#ffffff',
                border: '1px solid rgba(12, 29, 66, 0.1)',
                borderTop: `4px solid ${m.color}`,
                boxShadow: '0 8px 24px rgba(12, 29, 66, 0.05)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: '#0c1d42',
                  color: '#fdd835',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                {m.yr}
              </span>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: '#0c1d42' }}>{m.title}</h3>
              <p className="mut" style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="ab-made">
          <div className="ab-card">
            <img src="/images/paints.jpg" alt="INVENTO Paints Manufacturing" className="ab-made-img" />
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
        <div
          className="wrap"
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'center',
            gap: 32,
          }}
        >
          <div>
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
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <tin-fill
              src="/tin.webp"
              track="#mfg-process"
              style={{
                display: 'block',
                width: '100%',
                maxWidth: 300,
                minHeight: 300,
                filter: 'drop-shadow(0 20px 45px rgba(251, 140, 0, 0.28))',
              }}
            />
          </div>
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
            { img: '/images/paints.jpg', title: 'High-Speed Dispersion', sub: 'Automated mixing & tinting lines' },
            { img: '/images/primers.jpg', title: 'Quality & Viscosity Lab', sub: 'Batch-to-batch shade & gloss checks' },
            { img: '/images/thinners.jpg', title: 'Solvent & Thinner Blending', sub: 'Precision formulation for THIN-OL' },
            { img: '/images/protection.jpg', title: 'Automated Packaging', sub: 'Sealed 900 ml, 1L, 4L & 20L packs' },
          ].map((g) => (
            <div key={g.title} className="mfg-gcard">
              <img src={g.img} alt={g.title} loading="lazy" />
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
