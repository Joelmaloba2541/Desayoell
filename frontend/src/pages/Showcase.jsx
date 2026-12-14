import { useEffect, useState } from 'react'
import { getProjects } from '../api'

const filters = [
  { key: '', label: 'All projects' },
  { key: 'web', label: 'Web Apps' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'desktop', label: 'Desktop / Computer Apps' },
]

export default function Showcase() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('')
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (filter) params.platform = filter
    if (q.trim()) params.q = q.trim()
    getProjects(params).then(setItems).catch(() => setItems([])).finally(() => setLoading(false))
  }, [filter, q])

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Showcase</p>
          <h1>Real solutions, <span className="grad">beautifully built</span></h1>
          <p className="lead narrow">Explore our work across web, mobile, and desktop platforms. Each project is crafted to solve a real problem.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="showcase-toolbar">
            <div className="filters">
              {filters.map(f => (
                <button key={f.key} className={`filter-btn ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)}>{f.label}</button>
              ))}
            </div>
            <input className="search-input" placeholder="Search projects..." value={q} onChange={e => setQ(e.target.value)} />
          </div>

          {loading ? <div className="loading">Loading projects...</div> : (
            <div className="showcase-grid">
              {items.map(p => (
                <article className="card project-card" key={p.id}>
                  <div className="project-img" style={{backgroundImage: `url(${p.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80'})`}}>
                    <span className="platform-badge">{p.platform}</span>
                  </div>
                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p className="muted">{p.summary}</p>
                    {p.description && <p className="project-desc">{p.description}</p>}
                    <div className="tech-list">
                      {(p.tech_list || []).map(t => <span key={t} className="chip">{t}</span>)}
                    </div>
                    <div className="project-links">
                      {p.demo_url && <a href={p.demo_url} target="_blank" rel="noreferrer" className="text-link">Live demo →</a>}
                      {p.repo_url && <a href={p.repo_url} target="_blank" rel="noreferrer" className="text-link">Source →</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          {!loading && items.length === 0 && <div className="empty">No projects match your filter. Try another category.</div>}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container center-block">
          <p className="eyebrow">Have an idea?</p>
          <h2>Let's build your next <span className="grad">app</span></h2>
          <p className="muted narrow" style={{margin: '0 auto 1.5rem'}}>Whether it's a web platform, a mobile app, or a desktop tool - we'll turn your idea into something people love to use.</p>
          <a className="btn btn-primary" href="https://wa.me/254742705858?text=Hi%20Desayoell%2C%20I%27d%20like%20to%20build%20an%20app" target="_blank" rel="noreferrer">Start a project on WhatsApp</a>
        </div>
      </section>
    </div>
  )
}
