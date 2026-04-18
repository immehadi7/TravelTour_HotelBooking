import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { FACILITIES } from '../../utils/mockData'
import {
  FiTruck, FiShield, FiDroplet, FiActivity, FiWifi, FiFeather,
  FiPlay
} from 'react-icons/fi'

const ICON_MAP = {
  parking: FiTruck,
  safe: FiShield,
  pool: FiDroplet,
  gym: FiActivity,
  wifi: FiWifi,
  spa: FiFeather,
}

function FacilityCard({ facility, index, inView }) {
  const Icon = ICON_MAP[facility.icon] || FiShield
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="group flex flex-col items-center text-center p-6 hover:bg-white transition-all duration-300 cursor-default"
    >
      <div className="w-16 h-16 border border-gray-200 group-hover:border-gold flex items-center justify-center mb-4 transition-colors duration-300">
        <Icon size={24} className="text-gray-400 group-hover:text-gold transition-colors duration-300" />
      </div>
      <h3 className="font-medium text-primary text-sm tracking-wide mb-2">{facility.name}</h3>
      <p className="text-xs text-gray-400 leading-relaxed">{facility.description}</p>
    </motion.div>
  )
}

export default function FacilitiesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">What We Offer</p>
          <h2 className="section-title mb-4">Hotel Facilities</h2>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-500 max-w-xl mx-auto mt-6">
            A wonderful journey has taken possession of my entire soul, like those sweet mornings 
            of spring which I enjoy with my whole heart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Facilities Grid */}
          <div className="grid grid-cols-3 gap-2">
            {FACILITIES.map((facility, i) => (
              <FacilityCard key={facility.name} facility={facility} index={i} inView={inView} />
            ))}
          </div>

          {/* Image with video button */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80"
              alt="Hotel facilities"
              className="w-full h-[480px] object-cover"
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => setVideoOpen(true)}
                className="w-20 h-20 bg-gold/90 hover:bg-gold flex items-center justify-center text-white transition-all duration-300 shadow-gold group"
              >
                <FiPlay size={28} className="ml-1 group-hover:scale-110 transition-transform" />
              </button>
            </div>
            {/* Gold accent */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gold/10 border border-gold/30 -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="w-full max-w-4xl aspect-video bg-black">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              className="w-full h-full"
              allow="autoplay"
              title="Hotel Video"
            />
          </div>
        </div>
      )}
    </section>
  )
}
