import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { FiStar, FiAward } from 'react-icons/fi'

const STATS = [
  { value: 5, suffix: '', label: 'Stars Rating', icon: FiStar },
  { value: 88, suffix: '', label: 'Luxury Rooms', icon: null },
  { value: 15, suffix: '+', label: 'Years Experience', icon: null },
  { value: 98, suffix: '%', label: 'Guest Satisfaction', icon: null },
]

export default function TrustedSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=80"
                alt="Luxury car and hotel service"
                className="w-full h-[500px] object-cover"
              />
              {/* Decorative gold border */}
              <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 border-2 border-gold -z-10" />

              {/* Badge */}
              <div className="absolute -bottom-4 left-6 bg-white shadow-card px-6 py-4 flex items-center gap-4">
                <div className="bg-gold text-white w-12 h-12 flex items-center justify-center">
                  <FiAward size={24} />
                </div>
                <div>
                  <p className="font-serif text-xl font-bold text-primary">Award</p>
                  <p className="text-xs text-gray-500 tracking-wide">Best Hotel 2024–2025</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="section-subtitle">Why Choose Us</p>
            <h2 className="section-title mb-6">
              We Are
              <br />
              <span className="italic text-gold">Trusted</span>
            </h2>
            <div className="gold-divider" />
            <p className="text-gray-500 leading-relaxed mb-8 mt-6">
              The luxury rooms and suites combine elegant design with the simple beauty of a tropical retreat. 
              All our rooms are historically renovated with high-end furnishings. We have created the globe 
              to bring you only the best.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              A wonderful journey has taken possession of my entire soul, like these sweet mornings of spring 
              which I enjoy with my whole heart.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-gray-100">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="font-serif text-3xl font-bold text-primary mb-1">
                    {inView ? (
                      <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                    ) : '0'}
                  </div>
                  <div className="flex justify-center gap-0.5 mb-1">
                    {stat.icon === FiStar && Array.from({ length: 5 }).map((_, si) => (
                      <FiStar key={si} size={12} className="text-gold fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
