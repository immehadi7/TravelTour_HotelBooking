import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'
import { TESTIMONIALS } from '../../utils/mockData'

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white p-8 shadow-card relative">
      {/* Quote icon */}
      <FaQuoteLeft size={28} className="text-gold/20 absolute top-6 right-6" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar key={i} size={14}
            className={i < testimonial.rating ? 'text-gold fill-current' : 'text-gray-200 fill-current'} />
        ))}
      </div>

      {/* Comment */}
      <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">
        "{testimonial.comment}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-primary text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray-400">{testimonial.location}</p>
          <p className="text-xs text-gold mt-0.5">{testimonial.roomStayed}</p>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsCarousel() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="py-24 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">Guest Reviews</p>
          <h2 className="section-title mb-4">What Our Guests Say</h2>
          <div className="gold-divider mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.id}>
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
