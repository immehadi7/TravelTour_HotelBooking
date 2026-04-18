import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import {
  FiStar, FiUsers, FiMaximize, FiWifi, FiDroplet, FiActivity,
  FiTruck, FiShield, FiFeather, FiArrowLeft, FiHeart, FiShare2,
  FiChevronLeft, FiChevronRight, FiX
} from 'react-icons/fi'
import { ROOMS, TESTIMONIALS } from '../utils/mockData'
import { formatCurrency, calcNights, calcPriceBreakdown } from '../utils/helpers'

const ICON_MAP = {
  wifi: FiWifi, pool: FiDroplet, gym: FiActivity,
  parking: FiTruck, spa: FiFeather, safe: FiShield,
  bar: FiDroplet, room: FiShield, concierge: FiUsers,
  tv: FiShield, fridge: FiShield, lounge: FiUsers,
  chef: FiUsers, garden: FiActivity, kids: FiUsers, baby: FiUsers, ac: FiActivity,
}

export default function RoomDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const room = ROOMS.find(r => r.slug === slug) || ROOMS[0]
  const [checkIn, setCheckIn] = useState(null)
  const [checkOut, setCheckOut] = useState(null)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [wishlisted, setWishlisted] = useState(false)

  const nights = calcNights(checkIn, checkOut)
  const breakdown = nights > 0 ? calcPriceBreakdown(room, nights) : null

  const handleBook = () => {
    if (!checkIn || !checkOut) return
    navigate(`/booking?room=${room.slug}&checkIn=${checkIn.toISOString()}&checkOut=${checkOut.toISOString()}&adults=${adults}&children=${children}`)
  }

  const TABS = ['overview', 'amenities', 'policies', 'reviews']

  return (
    <>
      <Helmet>
        <title>{room.name} - TravelTour Hotel</title>
      </Helmet>

      {/* Page Hero / Gallery */}
      <div className="pt-20">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[60vh] min-h-[400px]">
          {/* Main image */}
          <div className="col-span-4 lg:col-span-2 row-span-2 relative overflow-hidden cursor-pointer"
            onClick={() => { setLightboxIndex(0); setLightboxOpen(true) }}>
            <img src={room.images[0]?.url} alt={room.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors" />
          </div>
          {/* Side images */}
          {room.images.slice(1, 3).map((img, i) => (
            <div key={i} className="hidden lg:block col-span-2 row-span-1 relative overflow-hidden cursor-pointer"
              onClick={() => { setLightboxIndex(i + 1); setLightboxOpen(true) }}>
              <img src={img.url} alt={img.altText}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              {i === 1 && room.images.length > 3 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <p className="text-white font-semibold text-lg">+{room.images.length - 3} more</p>
                </div>
              )}
            </div>
          ))}
          {room.images.length <= 2 && (
            <div className="hidden lg:block col-span-2 row-span-2 bg-cream" />
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back + Actions */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/rooms')}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gold transition-colors">
            <FiArrowLeft size={16} /> Back to Rooms
          </button>
          <div className="flex items-center gap-3">
            <button onClick={() => setWishlisted(!wishlisted)}
              className={`flex items-center gap-2 text-sm border px-4 py-2 transition-colors ${wishlisted ? 'border-red-500 text-red-500' : 'border-gray-200 text-gray-500 hover:border-gold hover:text-gold'}`}>
              <FiHeart size={14} className={wishlisted ? 'fill-current' : ''} />
              {wishlisted ? 'Saved' : 'Save'}
            </button>
            <button className="flex items-center gap-2 text-sm border border-gray-200 text-gray-500 px-4 py-2 hover:border-gold hover:text-gold transition-colors">
              <FiShare2 size={14} /> Share
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <p className="text-gold text-xs tracking-widest uppercase mb-1">{room.type.replace('_', ' ')}</p>
                  <h1 className="font-serif text-4xl font-bold text-primary">{room.name}</h1>
                  <div className="flex items-center gap-4 mt-2 flex-wrap text-sm text-gray-500">
                    <span className="flex items-center gap-1"><FiStar size={14} className="text-gold fill-current" /> {room.averageRating} ({room.numReviews} reviews)</span>
                    <span className="flex items-center gap-1"><FiUsers size={14} /> Max {room.maxGuests} guests</span>
                    <span className="flex items-center gap-1"><FiMaximize size={14} /> {room.sizeSqft} sqft</span>
                    <span>Floor {room.floor} · {room.view} View</span>
                  </div>
                </div>
                <div className="text-right">
                  {room.discountPrice && <p className="text-sm text-gray-400 line-through">{formatCurrency(room.pricePerNight)}</p>}
                  <p className="font-serif text-3xl font-bold text-gold">{formatCurrency(room.discountPrice || room.pricePerNight)}</p>
                  <p className="text-xs text-gray-400">per night</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <div className="flex gap-8">
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-medium tracking-wide capitalize transition-colors border-b-2 ${
                      activeTab === tab ? 'border-gold text-gold' : 'border-transparent text-gray-400 hover:text-primary'
                    }`}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <p className="text-gray-500 leading-relaxed mb-6">{room.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-gray-100">
                  {[
                    { label: 'Bed Type', value: room.bedType },
                    { label: 'Max Adults', value: room.maxAdults },
                    { label: 'Max Children', value: room.maxChildren },
                    { label: 'Size', value: `${room.sizeSqft} sqft` },
                  ].map(item => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs tracking-widest uppercase text-gold mb-1">{item.label}</p>
                      <p className="font-semibold text-primary">{item.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'amenities' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {room.amenities.map((a) => {
                  const Icon = ICON_MAP[a.icon] || FiShield
                  return (
                    <div key={a.amenity} className="flex items-center gap-3 p-4 border border-gray-100 hover:border-gold transition-colors">
                      <Icon size={18} className="text-gold shrink-0" />
                      <span className="text-sm text-gray-600">{a.amenity}</span>
                    </div>
                  )
                })}
              </motion.div>
            )}

            {activeTab === 'policies' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {[
                  { title: 'Check-In / Check-Out', content: 'Check-in from 3:00 PM. Check-out by 12:00 PM. Early check-in and late check-out available upon request.' },
                  { title: 'Cancellation Policy', content: 'Free cancellation up to 48 hours before check-in. Cancellations within 48 hours are charged one night\'s stay.' },
                  { title: 'Children & Extra Beds', content: 'Children are welcome. Cribs/rollaway beds available upon request. Extra beds may incur additional charges.' },
                  { title: 'Pet Policy', content: 'Pets are not permitted in standard rooms. Villa and suite guests may inquire about pet accommodation.' },
                  { title: 'Smoking Policy', content: 'All our rooms are non-smoking. A cleaning fee of $250 will be charged for violations.' },
                ].map(p => (
                  <div key={p.title}>
                    <h3 className="font-semibold text-primary mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.content}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {/* Rating Summary */}
                <div className="flex items-center gap-8 mb-8 pb-8 border-b border-gray-100">
                  <div className="text-center">
                    <p className="font-serif text-6xl font-bold text-primary">{room.averageRating}</p>
                    <div className="flex gap-0.5 justify-center my-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} size={14} className={i < Math.floor(room.averageRating) ? 'text-gold fill-current' : 'text-gray-200 fill-current'} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">{room.numReviews} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {['Cleanliness', 'Location', 'Service', 'Value'].map((cat, i) => {
                      const val = [4.9, 4.7, 4.8, 4.6][i]
                      return (
                        <div key={cat} className="flex items-center gap-3">
                          <span className="text-xs text-gray-400 w-20">{cat}</span>
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
                            <div className="h-full bg-gold rounded-full" style={{ width: `${(val / 5) * 100}%` }} />
                          </div>
                          <span className="text-xs font-medium w-6">{val}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Reviews list */}
                <div className="space-y-6">
                  {TESTIMONIALS.map(t => (
                    <div key={t.id} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-medium text-sm">{t.name}</p>
                          <p className="text-xs text-gray-400">{t.location}</p>
                        </div>
                        <div className="ml-auto flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <FiStar key={i} size={12} className={i < t.rating ? 'text-gold fill-current' : 'text-gray-200'} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed italic">"{t.comment}"</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Booking Widget - Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white shadow-card p-6 border-t-4 border-gold">
              <h3 className="font-serif text-xl font-semibold mb-1">Book This Room</h3>
              <p className="text-xs text-gray-400 mb-5">Fill in your dates to see the price</p>

              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-gold mb-1 block">Check In</label>
                  <DatePicker selected={checkIn} onChange={date => { setCheckIn(date); if (checkOut && date >= checkOut) setCheckOut(null) }}
                    minDate={new Date()} placeholderText="Select date"
                    className="input-field text-sm" dateFormat="MMM dd, yyyy" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gold mb-1 block">Check Out</label>
                  <DatePicker selected={checkOut} onChange={date => setCheckOut(date)}
                    minDate={checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()} placeholderText="Select date"
                    className="input-field text-sm" dateFormat="MMM dd, yyyy" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gold mb-1 block">Adults</label>
                  <div className="flex items-center border border-gray-200">
                    <button onClick={() => setAdults(Math.max(1, adults - 1))} className="px-4 py-2.5 text-gray-400 hover:text-gold">−</button>
                    <span className="flex-1 text-center text-sm">{adults}</span>
                    <button onClick={() => setAdults(Math.min(room.maxAdults, adults + 1))} className="px-4 py-2.5 text-gray-400 hover:text-gold">+</button>
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gold mb-1 block">Children</label>
                  <div className="flex items-center border border-gray-200">
                    <button onClick={() => setChildren(Math.max(0, children - 1))} className="px-4 py-2.5 text-gray-400 hover:text-gold">−</button>
                    <span className="flex-1 text-center text-sm">{children}</span>
                    <button onClick={() => setChildren(Math.min(room.maxChildren, children + 1))} className="px-4 py-2.5 text-gray-400 hover:text-gold">+</button>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              {breakdown && nights > 0 && (
                <div className="bg-cream p-4 mb-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>{formatCurrency(breakdown.pricePerNight)} × {nights} nights</span>
                    <span>{formatCurrency(breakdown.basePrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Service charge (10%)</span>
                    <span>{formatCurrency(breakdown.serviceCharge)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Tax (12%)</span>
                    <span>{formatCurrency(breakdown.taxAmount)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Cleaning fee</span>
                    <span>{formatCurrency(breakdown.cleaningFee)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-primary border-t border-gray-200 pt-2">
                    <span>Total</span>
                    <span className="text-gold">{formatCurrency(breakdown.totalPrice)}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleBook}
                disabled={!checkIn || !checkOut}
                className="btn-gold w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {!checkIn || !checkOut ? 'Select Dates to Book' : `Book Now · ${nights} nights`}
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">Free cancellation up to 48 hours before check-in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white"><FiX size={28} /></button>
          <button className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            onClick={e => { e.stopPropagation(); setLightboxIndex(Math.max(0, lightboxIndex - 1)) }}>
            <FiChevronLeft size={36} />
          </button>
          <img src={room.images[lightboxIndex]?.url} alt="" className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={e => e.stopPropagation()} />
          <button className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            onClick={e => { e.stopPropagation(); setLightboxIndex(Math.min(room.images.length - 1, lightboxIndex + 1)) }}>
            <FiChevronRight size={36} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {room.images.map((_, i) => (
              <button key={i} onClick={e => { e.stopPropagation(); setLightboxIndex(i) }}
                className={`w-2 h-2 rounded-full transition-colors ${i === lightboxIndex ? 'bg-gold' : 'bg-white/40'}`} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
