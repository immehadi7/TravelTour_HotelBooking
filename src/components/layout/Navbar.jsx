import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMenu, FiX, FiUser, FiBell, FiChevronDown,
  FiLogOut, FiSettings, FiBookOpen, FiHeart
} from 'react-icons/fi'
import { openLoginModal, toggleMobileMenu, closeMobileMenu } from '../../store/slices/uiSlice'
import { logout } from '../../store/slices/authSlice'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Our Rooms', to: '/rooms' },
  { label: 'Reservation', to: '/reservation' },
  {
    label: 'Pages',
    children: [
      { label: 'Facilities', to: '/facilities' },
      { label: 'Activities', to: '/activities' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  { label: 'Blog', to: '/blog' },
]

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector(s => s.auth)
  const { mobileMenuOpen, unreadMessages } = useSelector(s => s.ui)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white shadow-card' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className={`transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-white'}`}>
                <div className="font-serif text-xl font-bold leading-none">Travel Tour</div>
                <div className="text-xs tracking-widest uppercase opacity-70">Luxury Hotel</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.children ? (
                    <button
                      className={`flex items-center gap-1 nav-link text-sm ${
                        scrolled ? 'text-primary' : 'text-white'
                      }`}
                    >
                      {link.label}
                      <FiChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `nav-link text-sm ${
                          scrolled ? (isActive ? 'text-gold' : 'text-primary') : (isActive ? 'text-gold' : 'text-white')
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-44 bg-white shadow-card-hover border-t-2 border-gold"
                      >
                        {link.children.map((child) => (
                          <NavLink
                            key={child.label}
                            to={child.to}
                            className="block px-5 py-3 text-sm text-primary hover:text-gold hover:bg-cream transition-colors"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <button className="relative hidden sm:block">
                    <FiBell size={20} className={scrolled ? 'text-primary' : 'text-white'} />
                    {unreadMessages > 0 && (
                      <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                        {unreadMessages}
                      </span>
                    )}
                  </button>

                  {/* User Menu */}
                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2"
                    >
                      <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-white text-sm font-medium">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                      <span className={`hidden sm:block text-sm font-medium ${scrolled ? 'text-primary' : 'text-white'}`}>
                        {user?.name?.split(' ')[0]}
                      </span>
                    </button>

                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="absolute right-0 top-full mt-2 w-52 bg-white shadow-card-hover border-t-2 border-gold"
                        >
                          <div className="px-5 py-3 border-b border-gray-100">
                            <p className="text-sm font-semibold text-primary">{user?.name}</p>
                            <p className="text-xs text-gray-400">{user?.email}</p>
                          </div>
                          <NavLink to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 text-sm text-primary hover:text-gold hover:bg-cream">
                            <FiUser size={15} /> Dashboard
                          </NavLink>
                          <NavLink to="/dashboard/my-bookings" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 text-sm text-primary hover:text-gold hover:bg-cream">
                            <FiBookOpen size={15} /> My Bookings
                          </NavLink>
                          <NavLink to="/dashboard/wishlist" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 text-sm text-primary hover:text-gold hover:bg-cream">
                            <FiHeart size={15} /> Wishlist
                          </NavLink>
                          <NavLink to="/dashboard/settings" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-5 py-3 text-sm text-primary hover:text-gold hover:bg-cream">
                            <FiSettings size={15} /> Settings
                          </NavLink>
                          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-5 py-3 text-sm text-red-500 hover:bg-red-50 border-t border-gray-100">
                            <FiLogOut size={15} /> Sign Out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => dispatch(openLoginModal())}
                  className={`text-sm font-medium tracking-wide border px-5 py-2 transition-all duration-300 ${
                    scrolled
                      ? 'border-gold text-gold hover:bg-gold hover:text-white'
                      : 'border-white text-white hover:bg-white hover:text-primary'
                  }`}
                >
                  Login
                </button>
              )}

              {/* Mobile menu */}
              <button
                className="lg:hidden"
                onClick={() => dispatch(toggleMobileMenu())}
              >
                {mobileMenuOpen
                  ? <FiX size={24} className={scrolled ? 'text-primary' : 'text-white'} />
                  : <FiMenu size={24} className={scrolled ? 'text-primary' : 'text-white'} />
                }
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-primary overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {NAV_LINKS.map((link) => (
                  <div key={link.label}>
                    {link.children ? (
                      <>
                        <p className="text-white/50 text-xs tracking-widest uppercase mb-2">{link.label}</p>
                        {link.children.map((child) => (
                          <NavLink
                            key={child.label}
                            to={child.to}
                            onClick={() => dispatch(closeMobileMenu())}
                            className="block py-2 text-white/80 hover:text-gold text-sm pl-3"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </>
                    ) : (
                      <NavLink
                        to={link.to}
                        onClick={() => dispatch(closeMobileMenu())}
                        className={({ isActive }) =>
                          `block py-2 text-sm font-medium ${isActive ? 'text-gold' : 'text-white/80 hover:text-white'}`
                        }
                      >
                        {link.label}
                      </NavLink>
                    )}
                  </div>
                ))}
                {!isAuthenticated && (
                  <button
                    onClick={() => { dispatch(openLoginModal()); dispatch(closeMobileMenu()) }}
                    className="btn-gold w-full mt-4 justify-center"
                  >
                    Login
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
