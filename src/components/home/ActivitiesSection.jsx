import { useNavigate } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { ACTIVITIES } from '../../utils/mockData'

function ActivityCard({ activity, index, inView }) {
  const navigate = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden cursor-pointer h-80"
      onClick={() => navigate('/activities')}
    >
      <img
        src={activity.image}
        alt={activity.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-gold transition-colors">
          {activity.title}
        </h3>
        <p className="text-white/70 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          {activity.description}
        </p>
        <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300">
          Explore <FiArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  )
}

export default function ActivitiesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="py-24 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">Experiences</p>
          <h2 className="section-title mb-4">Activities</h2>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-500 max-w-xl mx-auto mt-6">
            A wonderful journey has taken possession of my entire soul. Like those sweet mornings 
            of spring which I enjoy with my whole heart.
          </p>
        </motion.div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACTIVITIES.map((activity, i) => (
            <ActivityCard key={activity.id} activity={activity} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
