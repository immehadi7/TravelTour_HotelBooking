import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import {
  FiCalendar, FiDollarSign, FiHeart, FiAward,
  FiArrowRight, FiStar, FiClock
} from 'react-icons/fi'
import { ROOMS } from '../../utils/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'

const MOCK_BOOKINGS = [
  {
    id: 'b1', room: ROOMS[0], bookingRef: 'HTL-20260418-A2B3',
    checkIn: '2026-05-10', checkOut: '2026-05-13',
    status: 'confirmed', totalPrice: 1440, nights: 3,
  },
  {
    id: 'b2', room: ROOMS[1], bookingRef: 'HTL-20260320-C4D5',
    checkIn: '2026-03-20', checkOut: '2026-03-22',
    status: 'checked_out', totalPrice: 528, nights: 2,
  },
]

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  checked_in: 'bg-blue-100 text-blue-700',
  checked_out: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
}

export default function DashboardHome() {
  const { user } = useSelector(s => s.auth)
  const navigate = useNavigate()

  const stats = [
    { icon: FiCalendar, label: 'Total Bookings', value: '12', sub: '2 upcoming', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: FiDollarSign, label: 'Total Spent', value: '$4,820', sub: 'Lifetime', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: FiHeart, label: 'Wishlist', value: '7', sub: 'Saved rooms', color: 'text-red-500', bg: 'bg-red-50' },
    { icon: FiAward, label: 'Loyalty Points', value: '482', sub: 'Gold member', color: 'text-gold', bg: 'bg-gold/10' },
  ]

  return (
    <div>
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-serif text-3xl font-bold text-primary mb-1">
          Welcome back, {user?.name?.split(' ')[0] || 'Guest'}! 👋
        </h1>
        <p className="text-gray-500">Here's what's happening with your account today.</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-lg p-5 shadow-card"
          >
            <div className={`w-10 h-10 ${s.bg} rounded-lg flex items-center justify-center mb-3`}>
              <s.icon size={20} className={s.color} />
            </div>
            <p className="font-serif text-2xl font-bold text-primary">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            <p className="text-xs text-gray-300 mt-0.5">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Booking Highlight */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Stay */}
          <div className="bg-white shadow-card rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-primary">Upcoming Stay</h2>
              <button onClick={() => navigate('/dashboard/my-bookings')}
                className="text-xs text-gold hover:underline flex items-center gap-1">
                All bookings <FiArrowRight size={12} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex gap-4 items-center bg-gradient-to-r from-primary to-gray-800 p-5 rounded-lg text-white">
                <img src={MOCK_BOOKINGS[0].room.images[0]?.url} alt=""
                  className="w-20 h-16 object-cover rounded shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-gold text-xs tracking-widest uppercase mb-1">Confirmed</p>
                  <p className="font-serif text-lg font-semibold truncate">{MOCK_BOOKINGS[0].room.name}</p>
                  <div className="flex items-center gap-3 text-white/60 text-xs mt-1">
                    <span className="flex items-center gap-1"><FiCalendar size={11} /> {formatDate(MOCK_BOOKINGS[0].checkIn)}</span>
                    <span>→</span>
                    <span>{formatDate(MOCK_BOOKINGS[0].checkOut)}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-white/60 text-xs mb-1">Total</p>
                  <p className="text-gold font-bold text-lg">{formatCurrency(MOCK_BOOKINGS[0].totalPrice)}</p>
                  <div className="flex items-center gap-1 text-white/50 text-xs mt-1">
                    <FiClock size={10} />
                    <span>22 days away</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Bookings Table */}
          <div className="bg-white shadow-card rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-primary">Recent Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-xs text-gray-400 tracking-wide">
                    <th className="text-left px-6 py-3">Room</th>
                    <th className="text-left px-6 py-3">Dates</th>
                    <th className="text-left px-6 py-3">Status</th>
                    <th className="text-right px-6 py-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_BOOKINGS.map(b => (
                    <tr key={b.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={b.room.images[0]?.url} alt="" className="w-10 h-8 object-cover rounded" />
                          <div>
                            <p className="text-sm font-medium text-primary">{b.room.name}</p>
                            <p className="text-xs text-gray-400 font-mono">{b.bookingRef}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{formatDate(b.checkIn, 'MMM dd')}</p>
                        <p className="text-xs text-gray-400">{b.nights} nights</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[b.status] || 'bg-gray-100 text-gray-600'}`}>
                          {b.status.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="font-semibold text-primary">{formatCurrency(b.totalPrice)}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Loyalty Card */}
          <div className="bg-gradient-to-br from-primary to-gray-800 rounded-lg p-6 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-12 translate-x-12" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gold text-xs tracking-widest uppercase">Loyalty Card</p>
                <span className="bg-gold/20 text-gold text-xs px-2 py-1 rounded">GOLD</span>
              </div>
              <p className="font-serif text-3xl font-bold mb-1">482</p>
              <p className="text-white/50 text-xs mb-4">Total Points</p>
              <div className="mb-2">
                <div className="flex justify-between text-xs text-white/50 mb-1">
                  <span>Progress to Platinum</span>
                  <span>482 / 2000</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full">
                  <div className="h-full bg-gold rounded-full" style={{ width: '24%' }} />
                </div>
              </div>
              <p className="text-white/40 text-xs">1,518 more points to reach Platinum</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white shadow-card rounded-lg p-5">
            <h3 className="font-semibold text-primary mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Browse Rooms', action: () => navigate('/rooms') },
                { label: 'View My Bookings', action: () => navigate('/dashboard/my-bookings') },
                { label: 'My Wishlist', action: () => navigate('/dashboard/wishlist') },
                { label: 'Edit Profile', action: () => navigate('/dashboard/settings') },
              ].map(item => (
                <button key={item.label} onClick={item.action}
                  className="flex items-center justify-between w-full py-2.5 text-sm text-gray-600 hover:text-gold transition-colors border-b border-gray-50 last:border-0">
                  {item.label}
                  <FiArrowRight size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Recommended Room */}
          <div className="bg-white shadow-card rounded-lg overflow-hidden">
            <p className="px-5 py-4 font-semibold text-primary text-sm border-b border-gray-100">Recommended For You</p>
            <div
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => navigate(`/rooms/${ROOMS[2].slug}`)}
            >
              <img src={ROOMS[2].images[0]?.url} alt="" className="w-full h-32 object-cover rounded mb-3" />
              <p className="font-serif text-sm font-semibold">{ROOMS[2].name}</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} size={10} className={i < Math.floor(ROOMS[2].averageRating) ? 'text-gold fill-current' : 'text-gray-200'} />
                  ))}
                </div>
                <span className="text-gold font-bold text-sm">{formatCurrency(ROOMS[2].discountPrice || ROOMS[2].pricePerNight)}/night</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
