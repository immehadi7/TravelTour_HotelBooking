import { useNavigate } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

const COLLAGE_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80', className: 'col-span-2 row-span-2' },
  { url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=300&q=80', className: '' },
  { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&q=80', className: '' },
]

export default function DiscoverBanner() {
  const navigate = useNavigate()
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      className="relative py-24 overflow-hidden"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80"
          alt="Discover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 grid-rows-2 gap-3 h-80 lg:h-[420px]"
          >
            <div className="col-span-1 row-span-2 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1596436889106-be35e843f974?w=400&q=80"
                alt="Hotel Experience"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=300&q=80"
                alt="Hotel Room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1621293954908-907159247fc8?w=300&q=80"
                alt="Hotel Dining"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Exclusive Journal</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold leading-tight mb-6">
              Freedom to discover,
              <br />
              <span className="italic text-gold">confidence to explore</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold mb-6" />
            <p className="text-white/60 leading-relaxed mb-4">
              We are proud to offer our guests some of the most exclusive travel experiences that make 
              each destination so special. We'll connect you with the local experiences that make each 
              trip truly memorable.
            </p>
            <p className="text-white/60 leading-relaxed mb-10">
              Our team ensures each trip is carefully crafted to let you enjoy your vacation to the 
              fullest, with all the freedom and confidence you deserve.
            </p>

            <div className="flex items-center gap-6">
              <button
                onClick={() => navigate('/about')}
                className="btn-gold"
              >
                Learn More
              </button>
              <a
                href="/contact"
                className="flex items-center gap-2 text-white/70 hover:text-gold text-sm font-medium transition-colors"
              >
                Contact Us <FiArrowRight size={14} />
              </a>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                { value: '15K+', label: 'Happy Guests' },
                { value: '88', label: 'Luxury Rooms' },
                { value: '50+', label: 'Destinations' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-serif text-2xl font-bold text-gold">{s.value}</p>
                  <p className="text-xs text-white/50 tracking-wide mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
