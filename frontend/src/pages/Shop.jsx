import { useEffect, useState } from 'react'
import { getProducts } from '../api'

const filters = [
  { key: '', label: 'All' },
  { key: 'software', label: 'Software' },
  { key: 'hardware', label: 'Hardware' },
  { key: 'bundle', label: 'Bundles' },
]

export default function Shop() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getProducts(filter ? { category: filter } : {}).then(setItems).catch(() => setItems([])).finally(() => setLoading(false))
  }, [filter])

  const orderLink = (name) => `https://wa.me/254742705858?text=${encodeURIComponent(`Hi Desayoell, I'm interested in: ${name}. Please share more details.`)}`

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Shop & Packages</p>
          <h1>Quality tech, <span className="grad">ready for you</span></h1>
          <p className="lead narrow">Browse our popular products and packages. Need something specific? We'll source it and set it up for you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters">
            {filters.map(f => (
              <button key={f.key} className={`filter-btn ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)}>{f.label}</button>
            ))}
          </div>
          {loading ? <div className="loading">Loading products...</div> : (
            <div className="cards-grid three">
              {items.map(p => (
                <div className="card product-card" key={p.id}>
                  <div className="product-img" style={{backgroundImage: `url(${p.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80'})`}}>
                    <span className="cat-tag on-img">{p.category}</span>
                  </div>
                  <div className="product-body">
                    <h3>{p.name}</h3>
                    <p className="muted">{p.description}</p>
                    <div className="product-foot">
                      <span className="price">{p.currency} {Number(p.price).toLocaleString()}</span>
                      <a className="btn btn-primary btn-sm" href={orderLink(p.name)} target="_blank" rel="noreferrer">Order / Inquire</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && items.length === 0 && <p className="muted">No products in this category yet.</p>}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="eyebrow">Custom orders</p>
            <h2>Don't see what <span className="grad">you need?</span></h2>
            <p className="muted">We source laptops, desktops, networking gear, accessories, and custom software packages based on your exact needs and budget.</p>
            <a className="btn btn-primary" href="https://wa.me/254742705858?text=Hi%20Desayoell%2C%20I%20need%20help%20sourcing%20a%20product" target="_blank" rel="noreferrer">Request a custom quote</a>
          </div>
          <div className="perk-list">
            <div className="perk"><span className="perk-icon">✓</span><span>Genuine products with warranty guidance</span></div>
            <div className="perk"><span className="perk-icon">✓</span><span>Configuration & setup included on request</span></div>
            <div className="perk"><span className="perk-icon">✓</span><span>Honest recommendations for your budget</span></div>
            <div className="perk"><span className="perk-icon">✓</span><span>After-sales support you can reach</span></div>
          </div>
        </div>
      </section>
    </div>
  )
}
