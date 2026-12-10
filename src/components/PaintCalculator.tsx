import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, ArrowRight } from 'lucide-react'

export default function PaintCalculator() {
  const [area, setArea] = useState(1200)
  const [coats, setCoats] = useState<1 | 2>(2)
  // Average coverage ~130 sq.ft per litre per coat
  const litres = Math.ceil((area * coats) / 130)

  return (
    <section className="calc-sec sec" data-reveal>
      <div className="wrap calc-card">
        <div>
          <span className="tag">
            <Calculator size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Smart Paint Estimator
          </span>
          <h2>HOW MUCH PAINT DO YOU NEED?</h2>
          <p className="lead">
            Slide your wall area and select coats to estimate litres required
            for your project.
          </p>
          <div className="calc-controls">
            <label>
              <span>Wall Area: <b>{area} sq. ft.</b></span>
              <input
                type="range"
                min={200}
                max={5000}
                step={50}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
              />
            </label>
            <div className="chips" style={{ marginTop: 12 }}>
              <button
                type="button"
                className={coats === 1 ? 'on' : ''}
                onClick={() => setCoats(1)}
              >
                1 Coat (Refresh)
              </button>
              <button
                type="button"
                className={coats === 2 ? 'on' : ''}
                onClick={() => setCoats(2)}
              >
                2 Coats (Recommended)
              </button>
            </div>
          </div>
        </div>

        <div className="calc-result">
          <small>Estimated Requirement</small>
          <div className="calc-num">{litres} L</div>
          <p className="mut">Based on ~130 sq.ft / litre coverage</p>
          <Link to="/products?cat=paints" className="btn spectrum">
            Shop Wall Paints <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
