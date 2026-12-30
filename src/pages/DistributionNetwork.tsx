import { MapPin, Building2, MessageCircle } from 'lucide-react'
import { waLink } from '../utils/whatsapp'
import DistributionNetworkMap from '../components/DistributionNetwork'

const HUBS = [
  {
    name: 'Gopi Industries — Manufacturing Unit',
    city: 'Amravati, Maharashtra',
    role: 'Manufacturing Facility',
    color: '#fdd835',
  },
  {
    name: 'Viraj Paints — Manufacturing Unit',
    city: 'Burhanpur, Madhya Pradesh',
    role: 'Manufacturing Facility',
    color: '#4ade80',
  },
  {
    name: 'INVENTO Coats Pvt. Ltd. — Corporate Office',
    city: '614, Auroland, KJS Campus, Vidyavihar E, Mumbai 400053',
    role: 'Corporate Office',
    color: '#38bdf8',
  },
]

export default function DistributionNetwork() {
  return (
    <>
      <section
        className="dark sec"
        style={{
          paddingTop: 120,
          paddingBottom: 48,
          background: 'linear-gradient(180deg, #061c46 0%, #082358 100%)',
        }}
      >
        <div className="wrap">
          <span className="tag" style={{ color: '#fdd835' }}>Distribution Network</span>
          <h1 style={{ marginTop: 12, maxWidth: 740 }}>
            Delivering Across India from <span style={{ color: '#fdd835' }}>Our Core Hubs</span>
          </h1>
          <p style={{ maxWidth: 640, marginTop: 14, color: '#c9cfec', lineHeight: 1.65 }}>
            With manufacturing facilities in Amravati and Burhanpur and our corporate office in Mumbai, INVENTO supplies dealers, hardware stores, and industrial buyers with fast, reliable dispatch.
          </p>
        </div>
      </section>

      <DistributionNetworkMap />

      <section className="sec">
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <Building2 size={22} color="#e65100" />
            <h2 style={{ margin: 0 }}>Manufacturing &amp; Corporate Hubs</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 20 }}>
            {HUBS.map((h) => (
              <div
                key={h.name}
                style={{
                  borderRadius: 18,
                  padding: 24,
                  background: '#071126',
                  color: '#f4f7fb',
                  border: `1px solid ${h.color}44`,
                  boxShadow: '0 12px 30px rgba(7,17,38,0.14)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: h.color, fontWeight: 700, fontSize: '0.88rem', marginBottom: 10 }}>
                  <MapPin size={16} /> {h.city}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem', color: '#fff' }}>{h.name}</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#c9cfec', lineHeight: 1.55 }}>{h.role}</p>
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
              <h3 style={{ margin: '0 0 6px', color: '#fdd835' }}>Join the INVENTO Distribution Network</h3>
              <p style={{ margin: 0, color: '#c9cfec', fontSize: '0.95rem' }}>
                Become a THINOL Dealer at ₹25,000 or an Area Distributor at ₹1 Lakh.
              </p>
            </div>
            <a
              href={waLink('Hi INVENTO, I want to enquire about joining the Distribution Network in my area.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: '#fdd835', color: '#050a22', borderColor: '#fdd835' }}
            >
              <MessageCircle size={17} /> Enquire for Your City
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
