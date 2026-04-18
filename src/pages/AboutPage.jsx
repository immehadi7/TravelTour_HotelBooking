import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { FiAward, FiUsers, FiMapPin, FiStar } from 'react-icons/fi'

const TEAM = [
  { name: 'Charles Beaumont', title: 'General Manager', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80' },
  { name: 'Isabella Monroe', title: 'Head of Hospitality', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80' },
  { name: 'Raphael Santos', title: 'Executive Chef', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80' },
  { name: 'Aria Chen', title: 'Spa Director', img: 'https://images.unsplash.com/photo-1592621385612-4d7129426394?w=300&q=80' },
]

export default function AboutPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <>
      <Helmet><title>About Us - TravelTour Hotel</title></Helmet>

      {/* Hero */}
      <div className="relative h-72 sm:h-96 flex items-end">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="About" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-20">
          <p className="text-gold text-xs tracking-widest uppercase mb-2">Our Story</p>
          <h1 className="font-serif text-5xl text-white font-bold">About Us</h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-subtitle">Est. 2009</p>
              <h2 className="section-title mb-4">A Legacy of Luxury</h2>
              <div className="gold-divider" />
              <p className="text-gray-500 leading-relaxed mt-6 mb-4">
                Founded in 2009, TravelTour Hotel was born from a vision: to create a sanctuary where 
                world-class comfort meets authentic local culture. From our humble beginnings as a boutique 
                property, we have grown to become one of the most sought-after luxury hotel experiences in the region.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Every detail of our hotel — from the hand-sourced materials in our rooms to the locally-inspired 
                cuisine in our restaurants — reflects our deep commitment to excellence and our respect for the 
                places and communities we call home.
              </p>
              <div className="flex gap-6">
                <div className="text-center">
                  <FiAward size={28} className="text-gold mx-auto mb-2" />
                  <p className="text-xs text-gray-400">Best Luxury Hotel</p>
                  <p className="text-xs text-gray-400">2022–2025</p>
                </div>
                <div className="text-center">
                  <FiStar size={28} className="text-gold mx-auto mb-2" />
                  <p className="text-xs text-gray-400">5-Star Rated</p>
                  <p className="text-xs text-gray-400">TripAdvisor</p>
                </div>
                <div className="text-center">
                  <FiUsers size={28} className="text-gold mx-auto mb-2" />
                  <p className="text-xs text-gray-400">15,000+</p>
                  <p className="text-xs text-gray-400">Happy Guests</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80"
                alt="About Hotel" className="w-full h-[500px] object-cover" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold/10 border-2 border-gold -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 15, suffix: '+', label: 'Years of Excellence' },
              { value: 88, suffix: '', label: 'Luxury Rooms & Suites' },
              { value: 15000, suffix: '+', label: 'Happy Guests' },
              { value: 12, suffix: '', label: 'Awards Won' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl font-bold text-gold mb-2">
                  {inView ? <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} separator="," /> : '0'}
                </p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-subtitle">Our People</p>
            <h2 className="section-title">Meet The Team</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative overflow-hidden mb-4">
                  <img src={member.img} alt={member.name} className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-serif text-lg font-semibold">{member.name}</h3>
                <p className="text-xs text-gold tracking-wide mt-1">{member.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
