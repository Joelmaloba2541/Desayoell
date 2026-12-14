import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/showcase', label: 'Showcase' },
  { to: '/shop', label: 'Shop' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">D</span>
          <span className="brand-name">Desayoell</span>
        </Link>
        <button className={`nav-toggle ${open ? 'open' : ''}`} aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
          <span /><span /><span />
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <a className="btn btn-primary btn-sm" href="https://wa.me/254742705858" target="_blank" rel="noreferrer">Let's Talk</a>
        </div>
      </nav>
    </header>
  )
}
