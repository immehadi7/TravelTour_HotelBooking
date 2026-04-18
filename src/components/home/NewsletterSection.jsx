import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiMail, FiArrowRight } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Successfully subscribed to our newsletter!')
    setEmail('')
    setLoading(false)
  }

  return (
    <section
      className="relative py-24 overflow-hidden"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1920&q=80"
          alt="Newsletter background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="w-14 h-14 border border-gold/50 flex items-center justify-center mx-auto mb-6">
            <FiMail size={24} className="text-gold" />
          </div>
          <p className="section-subtitle text-gold">Stay Connected</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-4">
            Newsletter
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-white/60 mb-10">
            Subscribe to the newsletter to get updated to news and promotions, 
            exclusive deals, and insider travel tips.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-0 max-w-xl mx-auto">
            <div className="flex-1 relative">
              <FiMail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white pl-11 pr-4 py-4 text-sm text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gold hover:bg-gold-dark text-white px-6 py-4 flex items-center gap-2 text-sm font-medium tracking-wide transition-colors duration-300 disabled:opacity-70 shrink-0"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Subscribe <FiArrowRight size={14} /></>
              )}
            </button>
          </form>

          <p className="text-white/30 text-xs mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
