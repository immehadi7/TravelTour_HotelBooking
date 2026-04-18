import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import {
  FiHome, FiBookOpen, FiHeart, FiStar, FiBell, FiAward,
  FiSettings, FiMessageCircle, FiMenu, FiX, FiChevronRight,
  FiLogOut, FiUser
} from 'react-icons/fi'
import { logout } from '../store/slices/authSlice'

const NAV_ITEMS = [
  { icon: FiHome, label: 'Overview', to: '/dashboard' },
  { icon: FiBookOpen, label: 'My Bookings', to: '/dashboard/my-bookings' },
  { icon: FiHeart, label: 'Wishlist', to: '/dashboard/wishlist' },
  { icon: FiStar, label: 'Reviews', to: '/dashboard/reviews' },
  { icon: FiBell, label: 'Notifications', to: '/dashboard/notifications' },
  { icon: FiAward, label: 'Loyalty & Rewards', to: '/dashboard/loyalty' },
  { icon: FiMessageCircle, label: 'Messages', to: '/dashboard/messages' },
  { icon: FiSettings, label: 'Profile & Settings', to: '/dashboard/settings' },
]

export default function DashboardLayout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(s => s.auth)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* User Profile */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-white text-lg font-bold shrink-0">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-white font-semibold truncate">{user?.name || 'Guest User'}</p>
            <p className="text-white/50 text-xs truncate">{user?.email}</p>
            <span className={`inline-block text-xs px-2 py-0.5 mt-1 font-medium ${
              user?.loyaltyTier === 'platinum' ? 'bg-purple-500/20 text-purple-300' :
              user?.loyaltyTier === 'gold' ? 'bg-gold/20 text-gold' :
              'bg-gray-500/20 text-gray-300'
            }`}>
              {user?.loyaltyTier?.toUpperCase() || 'SILVER'} MEMBER
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 group ${
                isActive
                  ? 'bg-gold text-white'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={17} className="shrink-0" />
            <span className="flex-1">{label}</span>
            <FiChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-sm text-white/50 hover:text-red-400 hover:bg-red-400/10 w-full transition-colors">
          <FiLogOut size={17} />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex pt-20">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-sidebar fixed top-20 bottom-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="absolute left-0 top-0 bottom-0 w-72 bg-sidebar"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-white font-serif">Dashboard</span>
              <button onClick={() => setSidebarOpen(false)} className="text-white/50 hover:text-white">
                <FiX size={20} />
              </button>
            </div>
            <SidebarContent />
          </motion.div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-20 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-500 hover:text-primary"
          >
            <FiMenu size={22} />
          </button>
          <div className="hidden lg:block">
            <p className="text-xs text-gray-400">Welcome back,</p>
            <p className="font-semibold text-primary">{user?.name?.split(' ')[0]} 👋</p>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="relative">
              <FiBell size={20} className="text-gray-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-white text-xs rounded-full flex items-center justify-center">3</span>
            </button>
            <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-medium">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
