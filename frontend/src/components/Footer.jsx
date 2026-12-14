import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark">D</span><span className="brand-name">Desayoell</span></div>
          <p className="muted">Smart software, reliable hardware, real results. We help people and businesses build, buy, and grow with the right technology.</p>
          <div className="footer-contact">
            <a href="tel:+254742705858">+254 742 705 858</a>
            <a href="mailto:malobajoel011@gmail.com">malobajoel011@gmail.com</a>
            <span>Nairobi, Kenya</span>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/showcase">Showcase</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>What we do</h4>
          <ul className="footer-links">
            <li><span>Web, mobile & desktop apps</span></li>
            <li><span>Hardware sourcing & setup</span></li>
            <li><span>IT consultation</span></li>
            <li><span>AI & automation</span></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p className="muted">Have an idea or need the right device? Let's make it happen.</p>
          <a className="btn btn-primary" href="https://wa.me/254742705858" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Desayoell. All rights reserved.</span>
        <span className="muted">Built with care in Kenya.</span>
      </div>
    </footer>
  )
}
