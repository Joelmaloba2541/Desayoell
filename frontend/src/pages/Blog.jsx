import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../api'

function fmt(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function Blog() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (q.trim()) params.q = q.trim()
    getPosts(params).then(setItems).catch(() => setItems([])).finally(() => setLoading(false))
  }, [q])

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Blog & Insights</p>
          <h1>Ideas, guides & <span className="grad">tech tips</span></h1>
          <p className="lead narrow">Practical advice on software, hardware, and making smart tech decisions.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="showcase-toolbar">
            <div />
            <input className="search-input" placeholder="Search articles..." value={q} onChange={e => setQ(e.target.value)} />
          </div>
          {loading ? <div className="loading">Loading posts...</div> : (
            <div className="blog-grid">
              {items.map(p => (
                <Link to={`/blog/${p.slug}`} className="card blog-card" key={p.id}>
                  <div className="blog-img" style={{backgroundImage: `url(${p.cover_image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80'})`}} />
                  <div className="blog-body">
                    <div className="blog-meta"><span className="cat-tag">{p.category}</span><span className="muted small">{fmt(p.published_at || p.created_at)}</span></div>
                    <h3>{p.title}</h3>
                    <p className="muted">{p.excerpt}</p>
                    <span className="text-link">Read article →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {!loading && items.length === 0 && <div className="empty">No posts found.</div>}
        </div>
      </section>
    </div>
  )
}
