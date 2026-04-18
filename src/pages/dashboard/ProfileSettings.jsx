import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiCamera,
  FiLock, FiShield, FiMoon, FiSun, FiBell, FiGlobe,
  FiDollarSign, FiSave, FiAlertTriangle
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import { toggleDarkMode } from '../../store/slices/uiSlice'

const ROOM_TYPES = ['Any', 'Classic', 'Deluxe', 'Luxury', 'Suite', 'Villa']
const AMENITY_PREFS = ['Free WiFi', 'Pool Access', 'Spa Access', 'Gym', 'Butler Service', 'Kitchen']
const CURRENCIES = ['USD', 'BDT', 'EUR', 'GBP', 'SGD']
const LANGUAGES = ['English', 'বাংলা', 'العربية']

export default function ProfileSettings() {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const { darkMode } = useSelector(s => s.ui)
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [selectedAmenities, setSelectedAmenities] = useState(['Free WiFi', 'Pool Access'])
  const [twoFAEnabled, setTwoFAEnabled] = useState(false)

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: '',
      currency: 'USD',
      language: 'English',
    }
  })

  const { register: regPwd, handleSubmit: handlePwd, watch, reset: resetPwd } = useForm()

  const onSaveProfile = async (data) => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Profile updated successfully!')
    setSaving(false)
  }

  const onChangePassword = async (data) => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Password changed successfully!')
    resetPwd()
    setSaving(false)
  }

  const TABS = [
    { id: 'profile', label: 'Personal Info', icon: FiUser },
    { id: 'preferences', label: 'Preferences', icon: FiGlobe },
    { id: 'security', label: 'Security', icon: FiShield },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-primary mb-1">Profile & Settings</h1>
        <p className="text-gray-500">Manage your account settings and preferences.</p>
      </div>

      {/* Avatar */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-6 flex items-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gold flex items-center justify-center text-white text-3xl font-bold font-serif">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center hover:bg-gold transition-colors">
            <FiCamera size={13} />
          </button>
        </div>
        <div>
          <p className="font-serif text-xl font-bold text-primary">{user?.name || 'Guest User'}</p>
          <p className="text-gray-400 text-sm">{user?.email}</p>
          <span className={`inline-block mt-1 text-xs px-2 py-0.5 font-medium ${
            user?.loyaltyTier === 'platinum' ? 'bg-purple-100 text-purple-700' :
            user?.loyaltyTier === 'gold' ? 'bg-gold/20 text-gold-dark' :
            'bg-gray-100 text-gray-600'
          }`}>
            {(user?.loyaltyTier || 'silver').toUpperCase()} MEMBER
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg mb-6 overflow-x-auto">
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-all ${
              activeTab === tab.id ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary'
            }`}>
            <tab.icon size={14} />{tab.label}
          </button>
        ))}
      </div>

      {/* Personal Info */}
      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-card p-6">
          <h2 className="font-semibold text-primary mb-5">Personal Information</h2>
          <form onSubmit={handleSubmit(onSaveProfile)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Full Name</label>
                <div className="relative">
                  <FiUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register('name')} className="input-field pl-9" placeholder="Your name" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Email</label>
                <div className="relative">
                  <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register('email')} type="email" className="input-field pl-9" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Phone</label>
                <div className="relative">
                  <FiPhone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register('phone')} className="input-field pl-9" placeholder="+880..." />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Address</label>
                <div className="relative">
                  <FiMapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register('address')} className="input-field pl-9" placeholder="Your city, country" />
                </div>
              </div>
            </div>
            <button type="submit" disabled={saving} className="btn-gold flex items-center gap-2 disabled:opacity-70">
              {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <FiSave size={14} />}
              Save Changes
            </button>
          </form>
        </motion.div>
      )}

      {/* Preferences */}
      {activeTab === 'preferences' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="font-semibold text-primary mb-5">Travel Preferences</h2>
            <div className="mb-4">
              <label className="text-xs tracking-widest uppercase text-gray-400 mb-2 block">Preferred Room Type</label>
              <div className="flex flex-wrap gap-2">
                {ROOM_TYPES.map(t => (
                  <button key={t} className="text-sm border border-gray-200 px-4 py-2 hover:border-gold hover:text-gold transition-colors">
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-400 mb-2 block">Preferred Amenities</label>
              <div className="flex flex-wrap gap-2">
                {AMENITY_PREFS.map(a => (
                  <button key={a}
                    onClick={() => setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a])}
                    className={`text-sm border px-4 py-2 transition-colors ${selectedAmenities.includes(a) ? 'border-gold bg-gold/10 text-gold' : 'border-gray-200 hover:border-gold hover:text-gold'}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="font-semibold text-primary mb-5">Regional Settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block flex items-center gap-1">
                  <FiDollarSign size={12} /> Currency
                </label>
                <select className="input-field">
                  {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block flex items-center gap-1">
                  <FiGlobe size={12} /> Language
                </label>
                <select className="input-field">
                  {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div className="flex items-center justify-between py-3 border-t border-gray-100">
              <div className="flex items-center gap-3">
                {darkMode ? <FiMoon className="text-gold" /> : <FiSun className="text-gold" />}
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-gray-400">Switch to dark theme</p>
                </div>
              </div>
              <button
                onClick={() => dispatch(toggleDarkMode())}
                className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-gold' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
            <button onClick={() => toast.success('Preferences saved!')} className="btn-gold mt-4 flex items-center gap-2">
              <FiSave size={14} /> Save Preferences
            </button>
          </div>
        </motion.div>
      )}

      {/* Security */}
      {activeTab === 'security' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="font-semibold text-primary mb-5 flex items-center gap-2"><FiLock className="text-gold" /> Change Password</h2>
            <form onSubmit={handlePwd(onChangePassword)} className="space-y-4 max-w-md">
              {['currentPassword', 'newPassword', 'confirmPassword'].map((field, i) => (
                <div key={field}>
                  <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">
                    {['Current Password', 'New Password', 'Confirm New Password'][i]}
                  </label>
                  <input type="password" {...regPwd(field, { required: true })}
                    className="input-field" placeholder="••••••••" />
                </div>
              ))}
              <button type="submit" disabled={saving} className="btn-gold flex items-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <FiSave size={14} />}
                Update Password
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="font-semibold text-primary mb-2 flex items-center gap-2"><FiShield className="text-gold" /> Two-Factor Authentication</h2>
            <p className="text-sm text-gray-500 mb-4">Add an extra layer of security to your account with TOTP-based 2FA.</p>
            <div className="flex items-center justify-between py-3 border border-gray-100 px-4">
              <div>
                <p className="text-sm font-medium">{twoFAEnabled ? '2FA is Enabled' : '2FA is Disabled'}</p>
                <p className="text-xs text-gray-400">Using authenticator app (Google/Authy)</p>
              </div>
              <button
                onClick={() => { setTwoFAEnabled(!twoFAEnabled); toast.success(twoFAEnabled ? '2FA disabled' : '2FA enabled!') }}
                className={`px-4 py-2 text-sm transition-colors ${twoFAEnabled ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
              >
                {twoFAEnabled ? 'Disable' : 'Enable'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-card p-6 border border-red-100">
            <h2 className="font-semibold text-red-600 mb-2 flex items-center gap-2"><FiAlertTriangle /> Danger Zone</h2>
            <p className="text-sm text-gray-500 mb-4">Permanently delete your account and all associated data. This cannot be undone.</p>
            <button onClick={() => toast.error('Please contact support to delete your account')}
              className="bg-red-500 text-white px-4 py-2 text-sm hover:bg-red-600 transition-colors">
              Delete Account
            </button>
          </div>
        </motion.div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-card p-6">
          <h2 className="font-semibold text-primary mb-5">Notification Preferences</h2>
          {[
            { label: 'Booking Confirmations', desc: 'Get notified when a booking is confirmed or updated', defaultOn: true },
            { label: 'Promotional Offers', desc: 'Receive special deals and discount codes', defaultOn: true },
            { label: 'Price Alerts', desc: 'Get notified when a wishlisted room price drops', defaultOn: false },
            { label: 'Loyalty Updates', desc: 'Points earned, tier changes, and expiry warnings', defaultOn: true },
            { label: 'Message Replies', desc: 'Notifications for new messages from hotel staff', defaultOn: true },
            { label: 'Newsletter', desc: 'Weekly hotel news and travel inspiration', defaultOn: false },
          ].map((item, i) => (
            <NotifRow key={item.label} {...item} />
          ))}
          <button onClick={() => toast.success('Notification preferences saved!')} className="btn-gold mt-6 flex items-center gap-2">
            <FiSave size={14} /> Save Preferences
          </button>
        </motion.div>
      )}
    </div>
  )
}

function NotifRow({ label, desc, defaultOn }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
      <div>
        <p className="text-sm font-medium text-primary">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ml-4 ${on ? 'bg-gold' : 'bg-gray-200'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${on ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  )
}
