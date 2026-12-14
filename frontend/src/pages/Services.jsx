import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getServices } from '../api'

const icons = { code: '</>', cpu: '◈', compass: '✦', bot: '◉', shield: '⛨', wifi: '◎', spark: '✦' }
const filters = [
  { key: '', label: 'All services' },
  { key: 'software', label: 'Software' },
  { key: 'hardware', label: 'Hardware' },
  { key: 'consultation', label: 'Consultation' },
  { key: 'ai', label: 'AI Solutions' },
]

export default function Services() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getServices(filter ? { category: filter } : {}).then(setItems).catch(() => setItems([])).finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our services</p>
          <h1>Everything you need to <span className="grad">build & grow</span></h1>
          <p className="lead narrow">From custom software to the right hardware and smart strategy - we bring it all together under one roof.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters">
            {filters.map(f => (
              <button key={f.key} className={`filter-btn ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)}>{f.label}</button>
            ))}
          </div>
          {loading ? <div className="loading">Loading services...</div> : (
            <div className="cards-grid">
              {items.map(s => (
                <div className="card service-card" key={s.id}>
                  <div className="card-icon">{icons[s.icon] || '✦'}</div>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.short_description}</p>
                  <p className="service-desc">{s.description}</p>
                  <div className="card-foot">
                    <span className="price-tag">{s.price_label || 'Get a quote'}</span>
                    <span className="cat-tag">{s.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && items.length === 0 && <p className="muted">No services found in this category.</p>}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>A simple process that <span className="grad">gets results</span></h2>
            <p className="muted">No jargon, no confusion. Just a clear path from your idea to a working solution.</p>
          </div>
          <div className="steps">
            <div className="step"><span className="step-n">01</span><div><h4>Discover</h4><p className="muted">We listen to your goals, challenges, and budget.</p></div></div>
            <div className="step"><span className="step-n">02</span><div><h4>Design & Plan</h4><p className="muted">We propose the right solution with a clear timeline and quote.</p></div></div>
            <div className="step"><span className="step-n">03</span><div><h4>Build & Deliver</h4><p className="muted">We build, test, and launch - keeping you in the loop.</p></div></div>
            <div className="step"><span className="step-n">04</span><div><h4>Support</h4><p className="muted">We stick around to maintain, improve, and support you.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Not sure what you need?</h2>
            <p>Get a free consultation - we'll help you figure out the best move.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-primary" to="/contact">Book a free consult</Link>
            <a className="btn btn-ghost light" href="tel:+254742705858">Call +254 742 705 858</a>
          </div>
        </div>
      </section>
    </div>
  )
}
