import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiCalendar, FiDownload, FiMessageCircle,
  FiRefreshCw, FiX, FiCheck, FiAlertTriangle
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import { ROOMS } from '../../utils/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'

const ALL_BOOKINGS = [
  {
    id: 'b1', room: ROOMS[0], bookingRef: 'HTL-20260418-A2B3',
    checkIn: '2026-05-10', checkOut: '2026-05-13',
    status: 'confirmed', paymentStatus: 'paid', totalPrice: 1440, nights: 3,
  },
  {
    id: 'b2', room: ROOMS[2], bookingRef: 'HTL-20260322-E6F7',
    checkIn: '2026-06-01', checkOut: '2026-06-04',
    status: 'pending', paymentStatus: 'unpaid', totalPrice: 960, nights: 3,
  },
  {
    id: 'b3', room: ROOMS[1], bookingRef: 'HTL-20260320-C4D5',
    checkIn: '2026-03-20', checkOut: '2026-03-22',
    status: 'checked_out', paymentStatus: 'paid', totalPrice: 528, nights: 2,
  },
  {
    id: 'b4', room: ROOMS[3], bookingRef: 'HTL-20260201-G8H9',
    checkIn: '2026-02-01', checkOut: '2026-02-05',
    status: 'cancelled', paymentStatus: 'refunded', totalPrice: 0, nights: 4,
  },
]

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: FiAlertTriangle },
  confirmed: { label: 'Confirmed', color: 'bg-green-100 text-green-700', icon: FiCheck },
  checked_in: { label: 'Checked In', color: 'bg-blue-100 text-blue-700', icon: FiCheck },
  checked_out: { label: 'Completed', color: 'bg-gray-100 text-gray-600', icon: FiCheck },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-600', icon: FiX },
}

const TABS = ['All', 'Upcoming', 'Completed', 'Cancelled']

export default function MyBookings() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('All')
  const [cancelConfirm, setCancelConfirm] = useState(null)

  const filtered = ALL_BOOKINGS.filter(b => {
    if (activeTab === 'All') return true
    if (activeTab === 'Upcoming') return ['pending', 'confirmed'].includes(b.status)
    if (activeTab === 'Completed') return ['checked_in', 'checked_out'].includes(b.status)
    if (activeTab === 'Cancelled') return b.status === 'cancelled'
    return true
  })

  const handleCancel = (id) => {
    toast.success('Booking cancelled. Refund will be processed within 5 business days.')
    setCancelConfirm(null)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-primary mb-1">My Bookings</h1>
        <p className="text-gray-500">Manage and track all your hotel reservations.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg mb-6 w-fit">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === tab ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary'
            }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-card">
            <FiCalendar size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400">No bookings found in this category</p>
            <button onClick={() => navigate('/rooms')} className="btn-gold mt-4">Book a Room</button>
          </div>
        ) : (
          filtered.map((booking, i) => {
            const statusCfg = STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending
            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white shadow-card rounded-lg overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Room Image */}
                  <div className="sm:w-48 h-40 sm:h-auto shrink-0">
                    <img src={booking.room.images[0]?.url} alt={booking.room.name}
                      className="w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusCfg.color}`}>
                          {statusCfg.label}
                        </span>
                        <h3 className="font-serif text-lg font-semibold mt-2">{booking.room.name}</h3>
                        <p className="text-xs text-gray-400 font-mono">{booking.bookingRef}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xl text-gold">{formatCurrency(booking.totalPrice)}</p>
                        <p className="text-xs text-gray-400">{booking.nights} nights</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1.5">
                        <FiCalendar size={13} className="text-gold" />
                        {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                      <button onClick={() => navigate(`/rooms/${booking.room.slug}`)}
                        className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 hover:border-gold hover:text-gold transition-colors">
                        View Room
                      </button>
                      <button className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 hover:border-gold hover:text-gold transition-colors flex items-center gap-1">
                        <FiDownload size={11} /> Invoice
                      </button>
                      <button className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 hover:border-gold hover:text-gold transition-colors flex items-center gap-1">
                        <FiMessageCircle size={11} /> Contact Hotel
                      </button>
                      {['confirmed', 'checked_out'].includes(booking.status) && (
                        <button
                          onClick={() => navigate(`/booking?room=${booking.room.slug}`)}
                          className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 hover:border-gold hover:text-gold transition-colors flex items-center gap-1"
                        >
                          <FiRefreshCw size={11} /> Rebook
                        </button>
                      )}
                      {['pending', 'confirmed'].includes(booking.status) && (
                        <button
                          onClick={() => setCancelConfirm(booking.id)}
                          className="text-xs border border-red-200 text-red-500 px-3 py-1.5 hover:bg-red-50 transition-colors flex items-center gap-1"
                        >
                          <FiX size={11} /> Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })
        )}
      </div>

      {/* Cancel Confirm Modal */}
      {cancelConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-8 max-w-md w-full shadow-card-hover">
            <FiAlertTriangle size={32} className="text-red-500 mb-4" />
            <h3 className="font-serif text-xl font-semibold mb-2">Cancel Booking?</h3>
            <p className="text-gray-500 text-sm mb-6">
              Are you sure you want to cancel this booking? A refund will be processed according to our cancellation policy.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setCancelConfirm(null)} className="btn-outline flex-1 justify-center">Keep Booking</button>
              <button onClick={() => handleCancel(cancelConfirm)} className="flex-1 bg-red-500 text-white py-3 text-sm hover:bg-red-600 transition-colors">
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
