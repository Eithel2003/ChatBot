import { useState, useRef, useEffect } from 'react'
import {sendMessage} from '../services/chatborService'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: '¡Hola! Soy tu asistente virtual' }
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    setMessages(prev => [...prev, { from: 'user', text: input }])
    const currentMessage = input
    setInput('')

    try {
      const res = await sendMessage(currentMessage)
      setMessages(prev => [...prev, { from: 'bot', text: res.reply }])
    } catch {
      setMessages(prev => [
        ...prev,
        { from: 'bot', text: 'Error al conectar con el servidor.' }
      ])
    }
  }

  return (
    <>
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Asistente Virtual</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-footer">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend}>Enviar</button>
          </div>
        </div>
      )}
    </>
  )
}
