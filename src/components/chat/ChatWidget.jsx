import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend, FiPaperclip } from 'react-icons/fi'
import { toggleChat } from '../../store/slices/uiSlice'

const INITIAL_MESSAGES = [
  {
    id: 1,
    type: 'admin',
    body: 'Hello! Welcome to TravelTour Hotel. How can I assist you today?',
    time: new Date().toISOString(),
    isAiReply: true,
  },
]

const QUICK_REPLIES = [
  'Check room availability',
  'Modify my booking',
  'Request late checkout',
  'Spa appointments',
  'Airport transfer',
]

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ChatWidget() {
  const dispatch = useDispatch()
  const { chatOpen, unreadMessages } = useSelector(s => s.ui)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, chatOpen])

  const sendMessage = async (text) => {
    if (!text.trim()) return
    const userMsg = {
      id: Date.now(),
      type: 'user',
      body: text,
      time: new Date().toISOString(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    await new Promise(r => setTimeout(r, 1500))
    setIsTyping(false)

    const responses = {
      'check room availability': 'I\'d be happy to help you check availability! Please visit our Rooms page or tell me your preferred dates and I\'ll assist you.',
      'modify my booking': 'To modify your booking, please go to Dashboard → My Bookings, or share your booking reference and I\'ll help right away.',
      'request late checkout': 'Late checkout requests are subject to availability. Standard checkout is 12:00 PM. Late checkout until 3:00 PM can be arranged for $30. Shall I request this for you?',
      'spa appointments': 'Our spa is open daily from 8 AM to 10 PM. We offer massages, facials, body treatments, and more. Would you like to book a specific treatment?',
      'airport transfer': 'We offer complimentary airport transfers for guests staying 3+ nights in suite categories. For other rooms, transfers are available at $45 each way.',
    }

    const key = text.toLowerCase()
    const reply = Object.entries(responses).find(([k]) => key.includes(k))?.[1]
      || 'Thank you for your message! Our concierge team will get back to you shortly. Is there anything else I can help you with?'

    setMessages(prev => [...prev, {
      id: Date.now() + 1,
      type: 'admin',
      body: reply,
      time: new Date().toISOString(),
      isAiReply: true,
    }])
  }

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden"
            style={{ height: '480px' }}
          >
            {/* Header */}
            <div className="bg-primary px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center text-white text-xs font-bold">
                    TT
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-primary" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">TravelTour Concierge</p>
                  <p className="text-white/50 text-xs">Online · Replies instantly</p>
                </div>
              </div>
              <button onClick={() => dispatch(toggleChat())} className="text-white/50 hover:text-white">
                <FiX size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] ${msg.type === 'user' ? 'order-2' : ''}`}>
                    <div className={`px-4 py-2.5 text-sm leading-relaxed ${
                      msg.type === 'user'
                        ? 'bg-gold text-white'
                        : 'bg-white text-primary shadow-sm border border-gray-100'
                    }`}>
                      {msg.body}
                    </div>
                    <p className={`text-xs text-gray-400 mt-1 ${msg.type === 'user' ? 'text-right' : ''}`}>
                      {formatTime(msg.time)}
                      {msg.isAiReply && ' · AI assisted'}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white shadow-sm border border-gray-100 px-4 py-3">
                    <div className="flex gap-1 items-center">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 bg-white border-t border-gray-100 overflow-x-auto shrink-0">
              <div className="flex gap-2 w-max">
                {QUICK_REPLIES.map((qr) => (
                  <button key={qr} onClick={() => sendMessage(qr)}
                    className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 whitespace-nowrap hover:border-gold hover:text-gold transition-colors">
                    {qr}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center gap-2 shrink-0">
              <button className="text-gray-400 hover:text-gold transition-colors">
                <FiPaperclip size={16} />
              </button>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                placeholder="Type your message..."
                className="flex-1 text-sm text-primary placeholder-gray-400 focus:outline-none"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="w-8 h-8 bg-gold flex items-center justify-center text-white disabled:opacity-40 hover:bg-gold-dark transition-colors shrink-0"
              >
                <FiSend size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => dispatch(toggleChat())}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gold hover:bg-gold-dark text-white shadow-gold flex items-center justify-center transition-colors duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {chatOpen ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <FiX size={22} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <FiMessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread badge */}
        {!chatOpen && unreadMessages > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
          >
            {unreadMessages}
          </motion.span>
        )}
      </motion.button>
    </>
  )
}
