import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getServices, getProjects, getTestimonials, getStats } from '../api'

const icons = { code: '</>', cpu: '◈', compass: '✦', bot: '◉', shield: '⛨', wifi: '◎', spark: '✦' }

export default function Home() {
  const [services, setServices] = useState([])
  const [projects, setProjects] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [stats, setStats] = useState(null)

  useEffect(() => {
    getServices({ featured: 'true' }).then(setServices).catch(() => {})
    getProjects({ featured: 'true' }).then(setProjects).catch(() => {})
    getTestimonials().then(setTestimonials).catch(() => {})
    getStats().then(setStats).catch(() => {})
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="grid-lines" />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Software · Hardware · Consultation</p>
            <h1>We build the tech.<br /><span className="grad">You own the future.</span></h1>
            <p className="lead">Desayoell helps you turn ideas into real products - from web, mobile and desktop apps to the right hardware and smart IT advice. One partner for your whole tech journey.</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">Get a free consult</Link>
              <Link to="/showcase" className="btn btn-ghost">See our work</Link>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars">
                <span style={{background:'#f59e6c'}}>G</span><span style={{background:'#6ee7b7'}}>B</span><span style={{background:'#93c5fd'}}>A</span>
              </div>
              <span className="muted">Trusted by businesses across Kenya</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card main">
              <div className="hc-top"><span className="dot red"/><span className="dot yellow"/><span className="dot green"/><span className="hc-title">desayoell.app</span></div>
              <div className="hc-body">
                <div className="hc-line dim">// your idea, shipped</div>
                <div className="hc-line"><span className="k">const</span> <span className="v">solution</span> = <span className="f">build</span>({'{'}</div>
                <div className="hc-line indent">web: <span className="s">true</span>, mobile: <span className="s">true</span>,</div>
                <div className="hc-line indent">desktop: <span className="s">true</span>,</div>
                <div className="hc-line indent">hardware: <span className="s">"sourced"</span>,</div>
                <div className="hc-line indent">support: <span className="s">"always"</span></div>
                <div className="hc-line">{'}'});</div>
                <div className="hc-line dim mt">→ Ready to launch 🚀</div>
              </div>
            </div>
            <div className="float-pill p1"><span className="pill-icon">⚡</span> Fast delivery</div>
            <div className="float-pill p2"><span className="pill-icon">🛡</span> Reliable support</div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat"><span className="stat-num">{stats ? stats.projects + '+' : '10+'}</span><span className="stat-label">Projects delivered</span></div>
          <div className="stat"><span className="stat-num">{stats ? stats.services + '+' : '6+'}</span><span className="stat-label">Services offered</span></div>
          <div className="stat"><span className="stat-num">24/7</span><span className="stat-label">AI assistant support</span></div>
          <div className="stat"><span className="stat-num">{stats ? stats.satisfaction + '%' : '98%'}</span><span className="stat-label">Client satisfaction</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Services built around <span className="grad">your goals</span></h2>
              <p className="muted">From idea to launch to support - we cover the full tech stack.</p>
            </div>
            <Link to="/services" className="btn btn-ghost">All services →</Link>
          </div>
          <div className="cards-grid">
            {services.map(s => (
              <div className="card service-card" key={s.id}>
                <div className="card-icon">{icons[s.icon] || '✦'}</div>
                <h3>{s.title}</h3>
                <p className="muted">{s.short_description}</p>
                <div className="card-foot">
                  <span className="price-tag">{s.price_label || 'Get a quote'}</span>
                  <span className="cat-tag">{s.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our showcase</p>
              <h2>Apps we've <span className="grad">crafted</span></h2>
              <p className="muted">Web, mobile, and desktop solutions built for real people.</p>
            </div>
            <Link to="/showcase" className="btn btn-ghost">View all projects →</Link>
          </div>
          <div className="showcase-grid">
            {projects.map(p => (
              <div className="card project-card" key={p.id}>
                <div className="project-img" style={{backgroundImage: `url(${p.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80'})`}}>
                  <span className="platform-badge">{p.platform}</span>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.summary}</p>
                  <div className="tech-list">
                    {(p.tech_list || []).slice(0,3).map(t => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Why Desayoell</p>
            <h2>More than a vendor.<br /><span className="grad">A tech partner.</span></h2>
            <p className="muted">We combine practical engineering with honest advice so you get solutions that actually work for your context and budget.</p>
            <ul className="check-list">
              <li><span className="check">✓</span> One stop for software, hardware, and AI</li>
              <li><span className="check">✓</span> Clear communication and honest pricing</li>
              <li><span className="check">✓</span> Built for Kenyan businesses and beyond</li>
              <li><span className="check">✓</span> Support that doesn't disappear after launch</li>
            </ul>
            <Link to="/contact" className="btn btn-primary">Talk to us</Link>
          </div>
          <div className="feature-stack">
            <div className="feature-item"><div className="fi-icon">🧠</div><div><h4>Consult first</h4><p className="muted">We understand your problem before proposing a solution.</p></div></div>
            <div className="feature-item"><div className="fi-icon">⚙️</div><div><h4>Build right</h4><p className="muted">Clean, scalable systems using modern tools.</p></div></div>
            <div className="feature-item"><div className="fi-icon">🤝</div><div><h4>Support always</h4><p className="muted">We stick around to keep things running smoothly.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2>People love working <span className="grad">with us</span></h2>
            </div>
          </div>
          <div className="cards-grid three">
            {testimonials.map(t => (
              <div className="card quote-card" key={t.id}>
                <div className="stars">{'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}</div>
                <p className="quote">"{t.quote}"</p>
                <div className="quote-by">
                  <div className="avatar">{t.name.charAt(0)}</div>
                  <div><div className="q-name">{t.name}</div><div className="muted small">{[t.role, t.company].filter(Boolean).join(', ')}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Got a project or need the right gear?</h2>
            <p>Let's talk. Get a free consultation and a clear plan forward.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href="https://wa.me/254742705858" target="_blank" rel="noreferrer">WhatsApp us</a>
            <Link className="btn btn-ghost light" to="/contact">Send a message</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
