import { useState, useRef, useEffect } from 'react'
import { sendChat } from '../api'

const seed = [
  { role: 'bot', text: "Hi! I'm the Desayoell assistant. Ask me about software, hardware, consultation, or getting a quote." }
]

const quick = [
  'I need a website',
  'Recommend a laptop',
  'Build a mobile app',
  'How can I contact you?'
]

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState(seed)
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, open])

  const doSend = async (text) => {
    const msg = (text ?? input).trim()
    if (!msg || loading) return
    const next = [...messages, { role: 'user', text: msg }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const history = next.slice(-8).map(m => ({ role: m.role, content: m.text }))
      const res = await sendChat(msg, history)
      setMessages(m => [...m, { role: 'bot', text: res.reply }])
    } catch (e) {
      setMessages(m => [...m, { role: 'bot', text: "Sorry, I couldn't reach the server right now. You can WhatsApp us at +254 742 705 858 or email malobajoel011@gmail.com." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`chatbot ${open ? 'open' : ''}`}>
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div>
              <div className="chat-title">Desayoell Assistant</div>
              <div className="chat-sub">Online · here to help</div>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="chat-messages" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>{m.text}</div>
            ))}
            {loading && <div className="chat-msg bot typing"><span/><span/><span/></div>}
          </div>
          <div className="chat-quick">
            {quick.map(q => <button key={q} onClick={() => doSend(q)} className="chip">{q}</button>)}
          </div>
          <form className="chat-input-row" onSubmit={(e) => { e.preventDefault(); doSend(); }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your message..." aria-label="Message" />
            <button type="submit" className="send-btn" disabled={loading || !input.trim()}>Send</button>
          </form>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen(v => !v)} aria-label="Open chat">
        {open ? '×' : '✦'}
        {!open && <span className="chat-fab-label">Ask AI</span>}
      </button>
    </div>
  )
}
