import { useNavigate } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { FiStar, FiArrowRight, FiUsers, FiMaximize } from 'react-icons/fi'
import { ROOMS } from '../../utils/mockData'
import { formatCurrency } from '../../utils/helpers'

function RoomCard({ room }) {
  const navigate = useNavigate()
  const price = room.discountPrice || room.pricePerNight

  return (
    <div className="group relative overflow-hidden bg-white shadow-card cursor-pointer h-[480px]"
      onClick={() => navigate(`/rooms/${room.slug}`)}>
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={room.images[0]?.url}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            className="btn-gold"
            onClick={(e) => { e.stopPropagation(); navigate(`/booking?room=${room.slug}`) }}
          >
            Book Now
          </button>
        </div>
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {room.discountPrice && (
            <span className="bg-gold text-white text-xs px-3 py-1 tracking-wide">DEAL</span>
          )}
          {room.isFeatured && (
            <span className="bg-primary text-white text-xs px-3 py-1 tracking-wide">FEATURED</span>
          )}
        </div>
        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/95 px-2 py-1 flex items-center gap-1">
          <FiStar size={12} className="text-gold fill-current" />
          <span className="text-xs font-semibold">{room.averageRating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-1">{room.type.replace('_', ' ')}</p>
            <h3 className="font-serif text-xl font-semibold text-primary group-hover:text-gold transition-colors">
              {room.name}
            </h3>
          </div>
          <div className="text-right">
            {room.discountPrice && (
              <p className="text-xs text-gray-400 line-through">{formatCurrency(room.pricePerNight)}</p>
            )}
            <p className="font-serif text-2xl font-bold text-gold">{formatCurrency(price)}</p>
            <p className="text-xs text-gray-400">per night</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <FiUsers size={12} /> {room.maxGuests} guests
          </span>
          <span className="flex items-center gap-1">
            <FiMaximize size={12} /> {room.sizeSqft} sqft
          </span>
          <span>{room.bedType} Bed</span>
          <span>{room.view} View</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} size={11}
                className={i < Math.floor(room.averageRating) ? 'text-gold fill-current' : 'text-gray-200 fill-current'} />
            ))}
            <span className="text-xs text-gray-400 ml-1">({room.numReviews})</span>
          </div>
          <button className="flex items-center gap-1 text-xs text-gold font-medium hover:gap-2 transition-all">
            View Details <FiArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function RoomPicker() {
  const navigate = useNavigate()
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
          <p className="section-subtitle">Accommodations</p>
          <h2 className="section-title mb-4">Pick Your Room</h2>
          <div className="gold-divider mx-auto" />
          <p className="text-gray-500 max-w-xl mx-auto mt-6">
            Each room is a sanctuary of comfort and style, crafted to offer you an unforgettable stay.
          </p>
          <button
            onClick={() => navigate('/rooms')}
            className="btn-outline mt-6"
          >
            View All Rooms
          </button>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {ROOMS.map((room) => (
              <SwiperSlide key={room.id}>
                <RoomCard room={room} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
