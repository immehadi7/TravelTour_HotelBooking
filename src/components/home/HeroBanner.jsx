import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { FiSearch, FiCalendar, FiUsers, FiChevronDown } from 'react-icons/fi'
import { setDates, setGuests, setRoomType } from '../../store/slices/bookingSlice'

const ROOM_TYPES = ['All Types', 'Classic', 'Deluxe', 'Luxury', 'VIP Lounge', 'Suite', 'Villa']

export default function HeroBanner() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [checkIn, setCheckIn] = useState(null)
  const [checkOut, setCheckOut] = useState(null)
  const [roomType, setRoomTypeState] = useState('All Types')
  const [adults, setAdults] = useState(2)
  const [children, setChildrenCount] = useState(0)
  const [guestDropdown, setGuestDropdown] = useState(false)
  const [typeDropdown, setTypeDropdown] = useState(false)

  const handleSearch = () => {
    dispatch(setDates({
      checkIn: checkIn?.toISOString() || null,
      checkOut: checkOut?.toISOString() || null,
    }))
    dispatch(setGuests({ adults, children }))
    dispatch(setRoomType(roomType === 'All Types' ? '' : roomType))
    navigate('/rooms')
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=1920&q=80"
          alt="Luxury hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        {/* Subtle grain overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-grain" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gold text-sm tracking-[0.3em] uppercase mb-4"
        >
          Welcome to TravelTour
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-5xl sm:text-6xl lg:text-8xl font-bold leading-tight mb-4"
        >
          Book Your
          <br />
          <span className="italic text-gold">Room</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/70 text-lg mb-10 font-light tracking-wide"
        >
          With best deals
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={() => navigate('/rooms')}
            className="btn-gold"
          >
            View All Rooms
          </button>
        </motion.div>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-10 w-full max-w-5xl mx-auto px-4 mt-12 sm:mt-16"
      >
        <div className="bg-white shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {/* Check In */}
            <div className="border-b lg:border-b-0 lg:border-r border-gray-100 relative">
              <div className="px-6 pt-4 pb-1">
                <label className="text-xs tracking-widest uppercase text-gold font-medium">Check In</label>
              </div>
              <div className="px-6 pb-4 flex items-center gap-2">
                <FiCalendar size={16} className="text-gray-400 shrink-0" />
                <DatePicker
                  selected={checkIn}
                  onChange={(date) => {
                    setCheckIn(date)
                    if (checkOut && date >= checkOut) setCheckOut(null)
                  }}
                  minDate={new Date()}
                  placeholderText="Select date"
                  className="text-sm text-primary placeholder-gray-400 w-full focus:outline-none cursor-pointer"
                  dateFormat="MMM dd, yyyy"
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="px-6 pt-4 pb-1">
                <label className="text-xs tracking-widest uppercase text-gold font-medium">Check Out</label>
              </div>
              <div className="px-6 pb-4 flex items-center gap-2">
                <FiCalendar size={16} className="text-gray-400 shrink-0" />
                <DatePicker
                  selected={checkOut}
                  onChange={(date) => setCheckOut(date)}
                  minDate={checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()}
                  placeholderText="Select date"
                  className="text-sm text-primary placeholder-gray-400 w-full focus:outline-none cursor-pointer"
                  dateFormat="MMM dd, yyyy"
                />
              </div>
            </div>

            {/* Room Type */}
            <div className="border-b sm:border-b-0 sm:border-r border-gray-100 relative">
              <div className="px-6 pt-4 pb-1">
                <label className="text-xs tracking-widest uppercase text-gold font-medium">Room Type</label>
              </div>
              <button
                className="px-6 pb-4 flex items-center gap-2 w-full text-left"
                onClick={() => { setTypeDropdown(!typeDropdown); setGuestDropdown(false) }}
              >
                <span className="text-sm text-primary flex-1">{roomType}</span>
                <FiChevronDown size={14} className={`text-gray-400 transition-transform ${typeDropdown ? 'rotate-180' : ''}`} />
              </button>
              {typeDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white shadow-card-hover z-20 border-t border-gray-100">
                  {ROOM_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => { setRoomTypeState(type); setTypeDropdown(false) }}
                      className={`block w-full text-left px-6 py-2.5 text-sm hover:text-gold hover:bg-cream transition-colors ${roomType === type ? 'text-gold bg-cream' : 'text-primary'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Guests + Search */}
            <div className="flex">
              {/* Guests */}
              <div className="flex-1 relative">
                <div className="px-6 pt-4 pb-1">
                  <label className="text-xs tracking-widest uppercase text-gold font-medium">Guests</label>
                </div>
                <button
                  className="px-6 pb-4 flex items-center gap-2 w-full text-left"
                  onClick={() => { setGuestDropdown(!guestDropdown); setTypeDropdown(false) }}
                >
                  <FiUsers size={15} className="text-gray-400 shrink-0" />
                  <span className="text-sm text-primary">{adults + children} Guest{adults + children !== 1 ? 's' : ''}</span>
                </button>
                {guestDropdown && (
                  <div className="absolute top-full left-0 right-0 bg-white shadow-card-hover z-20 p-4 border-t border-gray-100 min-w-[200px]">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-medium">Adults</p>
                        <p className="text-xs text-gray-400">Age 13+</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-7 h-7 border border-gray-200 text-sm hover:border-gold hover:text-gold transition-colors">−</button>
                        <span className="text-sm w-4 text-center">{adults}</span>
                        <button onClick={() => setAdults(Math.min(8, adults + 1))} className="w-7 h-7 border border-gray-200 text-sm hover:border-gold hover:text-gold transition-colors">+</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Children</p>
                        <p className="text-xs text-gray-400">Age 0–12</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setChildrenCount(Math.max(0, children - 1))} className="w-7 h-7 border border-gray-200 text-sm hover:border-gold hover:text-gold transition-colors">−</button>
                        <span className="text-sm w-4 text-center">{children}</span>
                        <button onClick={() => setChildrenCount(Math.min(6, children + 1))} className="w-7 h-7 border border-gray-200 text-sm hover:border-gold hover:text-gold transition-colors">+</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="bg-gold hover:bg-gold-dark text-white px-6 flex items-center justify-center transition-colors duration-300 min-w-[60px]"
                aria-label="Search rooms"
              >
                <FiSearch size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  )
}
