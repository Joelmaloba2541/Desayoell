import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../api'

function fmt(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [err, setErr] = useState(false)

  useEffect(() => {
    getPost(slug).then(setPost).catch(() => setErr(true))
  }, [slug])

  if (err) return (
    <div className="page"><div className="container section"><p>Post not found.</p><Link to="/blog" className="text-link">← Back to blog</Link></div></div>
  )
  if (!post) return <div className="page"><div className="container section"><div className="loading">Loading...</div></div></div>

  return (
    <div className="page">
      <section className="post-hero" style={{backgroundImage: `linear-gradient(to bottom, rgba(15,23,42,0.35), rgba(15,23,42,0.85)), url(${post.cover_image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=80'})`}}>
        <div className="container post-hero-inner">
          <Link to="/blog" className="back-link">← Back to blog</Link>
          <span className="cat-tag on-img">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-meta">{post.author_name} · {fmt(post.published_at || post.created_at)}</p>
        </div>
      </section>
      <section className="section">
        <div className="container post-layout">
          <article className="post-content">
            {post.content.split('\n').map((para, i) => para.trim() ? <p key={i}>{para}</p> : <br key={i} />)}
          </article>
          <aside className="post-aside">
            <div className="aside-card">
              <h4>Need help with this?</h4>
              <p className="muted">We can turn these ideas into a solution for your business.</p>
              <a className="btn btn-primary btn-sm" href="https://wa.me/254742705858" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <a className="aside-link" href="mailto:malobajoel011@gmail.com">malobajoel011@gmail.com</a>
              <a className="aside-link" href="tel:+254742705858">+254 742 705 858</a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
