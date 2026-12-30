import { useState } from 'react'
import { Star, MessageCircle, FileText, Film, Quote } from 'lucide-react'
import { waLink } from '../utils/whatsapp'
import colorMixingVid from '../assets/reels/color mixing.mp4'
import dampProofVid from '../assets/reels/damp proof.mp4'
import mixing2Vid from '../assets/reels/mixing 2.mp4'
import mixing3Vid from '../assets/reels/mixing 3.mp4'
import stripNowVid from '../assets/reels/strip now (video-converter.com).mp4'
import reel1Vid from '../assets/reels/reel1.mp4'
import reel2Vid from '../assets/reels/reel2.mp4'

type Tab = 'all' | 'reels' | 'posts' | 'testimonials'

const REELS = [
  { id: 'r1', title: 'Custom Shade Tinting & Blending', src: colorMixingVid },
  { id: 'r2', title: 'Apple Cool+ — Heat & Damp-Proof Coating', src: dampProofVid },
  { id: 'r3', title: 'Industrial Grey Pigment Dispersion', src: mixing2Vid },
  { id: 'r4', title: 'Factory Batching & Enamel Production', src: mixing3Vid },
  { id: 'r5', title: 'Stripp Now — Fast-Acting Paint Remover', src: stripNowVid },
  { id: 'r6', title: 'Gopi Industries — Complete Coating Range', src: reel1Vid },
  { id: 'r7', title: 'Factory Filtration & Drum Filling', src: reel2Vid },
]

const POSTS = [
  {
    id: 'p1',
    date: 'Updated Regularly',
    tag: 'Technical Guide',
    title: 'Choosing the Right Thinner: MTO vs NC vs PU Thinners',
    desc: 'A practical guide for contractors and industrial painters on matching solvent evaporation rates to weather and surface type.',
  },
  {
    id: 'p2',
    date: 'Updated Regularly',
    tag: 'Dealer Spotlight',
    title: 'How INVENTO Dealers Scale Fast with 27+ Coating Solutions',
    desc: 'From ₹25,000 starter dealerships to ₹1 Lakh area distributorships — building steady repeat demand.',
  },
  {
    id: 'p3',
    date: 'Updated Regularly',
    tag: 'Innovation',
    title: 'THINOL GREEN™ (900 ml): Low-Odour Performance for Interiors',
    desc: 'Engineered for residential and interior projects where low irritation and clean finish matter most.',
  },
]

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Rajeshwar Hardware & Paints',
    city: 'Amravati, Maharashtra',
    quote: 'THIN-OL moves faster than any other thinner on our counter. Painters specifically ask for it because there is no harsh smell.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Shree Sai Industrial Coatings',
    city: 'Nagpur, Maharashtra',
    quote: 'Consistent batch quality every single time. Their MTO and NC thinners give our fabrication clients a reliable finish.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Patel Timber & Polish Works',
    city: 'Burhanpur, MP',
    quote: 'We switched to INVENTO polishes and thinners two years ago. Zero complaints from our furniture contractors.',
    rating: 5,
  },
]

export default function KnowledgeCenter() {
  const [tab, setTab] = useState<Tab>('all')

  return (
    <>
      <section className="dark sec" style={{ paddingTop: 120, paddingBottom: 64 }}>
        <div className="wrap">
          <span className="tag" style={{ color: '#fdd835' }}>Knowledge Center</span>
          <h1 style={{ marginTop: 12, maxWidth: 720 }}>
            Reels, Insights &amp; <span style={{ color: '#fdd835' }}>Client Stories</span>
          </h1>
          <p style={{ maxWidth: 620, marginTop: 14, color: '#c9cfec', lineHeight: 1.65 }}>
            Stay updated with INVENTO product demos, technical coating guides, factory reels, and verified feedback from dealers and contractors across India.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
            {(
              [
                ['all', 'All Updates'],
                ['reels', 'Reels'],
                ['posts', 'Posts & Guides'],
                ['testimonials', 'Testimonials'],
              ] as [Tab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className="btn"
                style={{
                  background: tab === key ? '#fdd835' : 'rgba(255,255,255,0.08)',
                  color: tab === key ? '#050a22' : '#f4f7fb',
                  borderColor: tab === key ? '#fdd835' : 'rgba(255,255,255,0.2)',
                  padding: '10px 20px',
                  fontSize: '0.9rem',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {(tab === 'all' || tab === 'reels') && (
        <section className="sec">
          <div className="wrap">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <Film size={22} color="#e65100" />
              <h2 style={{ margin: 0 }}>Featured Reels</h2>
            </div>
            <style>{`
              .kc-reel-card {
                border-radius: 20px;
                overflow: hidden;
                border: 1px solid rgba(253, 216, 53, 0.22);
                background: #071126;
                box-shadow: 0 14px 36px rgba(7, 17, 38, 0.16);
                display: flex;
                flex-direction: column;
                transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
              }
              .kc-reel-card:hover {
                transform: translateY(-4px);
                border-color: rgba(253, 216, 53, 0.55);
                box-shadow: 0 20px 44px rgba(7, 17, 38, 0.24);
              }
            `}</style>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 22 }}>
              {REELS.map((r) => (
                <div key={r.id} className="kc-reel-card">
                  <div style={{ position: 'relative', background: '#04091a' }}>
                    <video
                      src={r.src}
                      controls
                      playsInline
                      preload="metadata"
                      style={{
                        width: '100%',
                        aspectRatio: '9 / 16',
                        maxHeight: 420,
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: 'rgba(7, 17, 38, 0.78)',
                        color: '#fdd835',
                        border: '1px solid rgba(253, 216, 53, 0.35)',
                        pointerEvents: 'none',
                      }}
                    >
                      INVENTO Reel
                    </span>
                  </div>
                  <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <h3 style={{ margin: 0, fontSize: '1.02rem', color: '#f4f7fb' }}>{r.title}</h3>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fdd835', flexShrink: 0 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'posts') && (
        <section className="sec" style={{ background: '#f7f8fc' }}>
          <div className="wrap">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <FileText size={22} color="#1e88e5" />
              <h2 style={{ margin: 0 }}>Posts &amp; Technical Guides</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {POSTS.map((p) => (
                <article
                  key={p.id}
                  style={{
                    borderRadius: 18,
                    padding: 24,
                    background: '#fff',
                    border: '1px solid rgba(11,18,64,0.1)',
                    boxShadow: '0 8px 24px rgba(11,18,64,0.04)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e88e5', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {p.tag}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#718096' }}>{p.date}</span>
                  </div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '1.12rem', lineHeight: 1.35 }}>{p.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: '#4a5568', lineHeight: 1.6 }}>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'testimonials') && (
        <section className="sec">
          <div className="wrap">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <Quote size={22} color="#2e7d32" />
              <h2 style={{ margin: 0 }}>Dealer &amp; Contractor Testimonials</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  style={{
                    borderRadius: 18,
                    padding: 24,
                    background: '#fff',
                    border: '1px solid rgba(11,18,64,0.1)',
                    boxShadow: '0 8px 24px rgba(11,18,64,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} size={16} fill="#fdd835" color="#fdd835" />
                      ))}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.65, color: '#1a202c' }}>
                      “{t.quote}”
                    </p>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(11,18,64,0.08)', paddingTop: 12 }}>
                    <strong style={{ display: 'block', fontSize: '0.95rem' }}>{t.name}</strong>
                    <span style={{ fontSize: '0.84rem', color: '#718096' }}>{t.city}</span>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 40,
                padding: 28,
                borderRadius: 20,
                background: 'linear-gradient(135deg, #071126, #0f2557)',
                color: '#fff',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 6px', color: '#fdd835' }}>Share Your INVENTO Story</h3>
                <p style={{ margin: 0, color: '#c9cfec', fontSize: '0.95rem' }}>
                  Have a project reel or feedback to feature in our Knowledge Center?
                </p>
              </div>
              <a
                href={waLink('Hi INVENTO, I would like to share a testimonial/reel for the Knowledge Center.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ background: '#25d366', color: '#050a22', borderColor: '#25d366' }}
              >
                <MessageCircle size={17} /> Send on WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
