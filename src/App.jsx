import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import RoomsPage from './pages/RoomsPage'
import RoomDetailPage from './pages/RoomDetailPage'
import BookingPage from './pages/BookingPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import DashboardLayout from './pages/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import MyBookings from './pages/dashboard/MyBookings'
import Wishlist from './pages/dashboard/Wishlist'
import LoyaltyPage from './pages/dashboard/LoyaltyPage'
import ProfileSettings from './pages/dashboard/ProfileSettings'

// Simple placeholder pages
const PlaceholderPage = ({ title }) => (
  <div className="min-h-screen pt-20 flex items-center justify-center bg-cream">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-primary mb-4">{title}</h1>
      <p className="text-gray-500">This page is coming soon.</p>
    </div>
  </div>
)

// Protected Route
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useSelector(s => s.auth)
  if (!isAuthenticated) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:slug" element={<RoomDetailPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/facilities" element={<PlaceholderPage title="Hotel Facilities" />} />
        <Route path="/activities" element={<PlaceholderPage title="Activities & Events" />} />
        <Route path="/blog" element={<PlaceholderPage title="Hotel Blog" />} />
        <Route path="/reservation" element={<RoomsPage />} />
      </Route>

      {/* Dashboard - Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="my-bookings" element={<MyBookings />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="reviews" element={<PlaceholderPage title="My Reviews" />} />
        <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
        <Route path="loyalty" element={<LoyaltyPage />} />
        <Route path="messages" element={<PlaceholderPage title="Messages" />} />
        <Route path="settings" element={<ProfileSettings />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-cream">
          <div className="text-center">
            <p className="font-serif text-8xl font-bold text-gold mb-4">404</p>
            <h1 className="font-serif text-3xl text-primary mb-4">Page Not Found</h1>
            <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
            <a href="/" className="btn-gold">Go Home</a>
          </div>
        </div>
      } />
    </Routes>
  )
}
