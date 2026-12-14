import { useState } from 'react'
import { sendInquiry } from '../api'

const initial = { name: '', email: '', phone: '', service_interest: 'consultation', budget: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [loading, setLoading] = useState(false)

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', msg: '' })
    try {
      await sendInquiry(form)
      setStatus({ type: 'ok', msg: "Message sent! We'll get back to you soon." })
      setForm(initial)
    } catch (err) {
      setStatus({ type: 'err', msg: 'Something went wrong. Please try WhatsApp or email us directly.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact us</p>
          <h1>Let's build something <span className="grad">great together</span></h1>
          <p className="lead narrow">Tell us about your project, the hardware you need, or the problem you want solved. We'll reply with a clear next step.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>Reach us directly</h2>
            <p className="muted">Prefer a quick chat? WhatsApp is the fastest way to reach us.</p>
            <div className="contact-cards">
              <a className="contact-card" href="https://wa.me/254742705858" target="_blank" rel="noreferrer">
                <span className="cc-icon">💬</span>
                <div><div className="cc-label">WhatsApp / Call</div><div className="cc-value">+254 742 705 858</div></div>
              </a>
              <a className="contact-card" href="mailto:malobajoel011@gmail.com">
                <span className="cc-icon">✉</span>
                <div><div className="cc-label">Email</div><div className="cc-value">malobajoel011@gmail.com</div></div>
              </a>
              <div className="contact-card">
                <span className="cc-icon">📍</span>
                <div><div className="cc-label">Location</div><div className="cc-value">Nairobi, Kenya (serving clients everywhere)</div></div>
              </div>
            </div>
            <div className="promise-box">
              <h4>What you get</h4>
              <ul className="check-list compact">
                <li><span className="check">✓</span> Free initial consultation</li>
                <li><span className="check">✓</span> Honest, practical recommendations</li>
                <li><span className="check">✓</span> Clear quote and timeline</li>
                <li><span className="check">✓</span> Friendly, ongoing support</li>
              </ul>
            </div>
          </div>

          <form className="contact-form card" onSubmit={submit}>
            <h3>Send a message</h3>
            <div className="form-row">
              <label>Full name<input name="name" value={form.name} onChange={onChange} required placeholder="Your name" /></label>
              <label>Email<input type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@example.com" /></label>
            </div>
            <div className="form-row">
              <label>Phone (optional)<input name="phone" value={form.phone} onChange={onChange} placeholder="+254..." /></label>
              <label>Service interested in
                <select name="service_interest" value={form.service_interest} onChange={onChange}>
                  <option value="software">Software Development</option>
                  <option value="hardware">Hardware & Devices</option>
                  <option value="consultation">Consultation</option>
                  <option value="purchase">Product Purchase</option>
                  <option value="support">Support</option>
                  <option value="other">Other</option>
                </select>
              </label>
            </div>
            <label>Budget range (optional)<input name="budget" value={form.budget} onChange={onChange} placeholder="e.g. KES 20,000 - 50,000" /></label>
            <label>Tell us about your needs<textarea name="message" value={form.message} onChange={onChange} required rows={5} placeholder="What do you want to build, buy, or solve?" /></label>
            {status.msg && <div className={`form-status ${status.type}`}>{status.msg}</div>}
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Sending...' : 'Send message'}</button>
            <p className="muted small">By sending, you agree we can contact you back about this inquiry.</p>
          </form>
        </div>
      </section>
    </div>
  )
}
