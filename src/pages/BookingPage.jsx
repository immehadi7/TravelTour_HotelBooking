import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useSelector, useDispatch } from 'react-redux'
import {
  FiCheck, FiCreditCard, FiUser, FiCalendar, FiDownload, FiMail
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import { ROOMS } from '../utils/mockData'
import { formatCurrency, calcNights, calcPriceBreakdown, formatDate, generateBookingRef } from '../utils/helpers'
import { openLoginModal } from '../store/slices/uiSlice'

const STEPS = ['Details', 'Guest Info', 'Payment', 'Confirmation']

const PAYMENT_METHODS = [
  { id: 'stripe', label: 'Credit / Debit Card', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'google_pay', label: 'Google Pay', icon: '🔵' },
  { id: 'apple_pay', label: 'Apple Pay', icon: '🍎' },
]

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className={`flex items-center justify-center w-9 h-9 text-sm font-medium border-2 transition-all duration-300 ${
            i < current ? 'bg-gold border-gold text-white' :
            i === current ? 'border-gold text-gold' :
            'border-gray-200 text-gray-400'
          }`}>
            {i < current ? <FiCheck size={16} /> : i + 1}
          </div>
          <span className={`hidden sm:block ml-2 text-xs tracking-wide ${i <= current ? 'text-primary' : 'text-gray-400'}`}>
            {step}
          </span>
          {i < STEPS.length - 1 && (
            <div className={`w-12 sm:w-20 h-0.5 mx-2 sm:mx-3 ${i < current ? 'bg-gold' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

export default function BookingPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector(s => s.auth)
  const [step, setStep] = useState(0)
  const [selectedPayment, setSelectedPayment] = useState('stripe')
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [bookingRef, setBookingRef] = useState('')

  const slug = searchParams.get('room') || 'luxury-suite'
  const room = ROOMS.find(r => r.slug === slug) || ROOMS[0]
  const checkIn = searchParams.get('checkIn') ? new Date(searchParams.get('checkIn')) : new Date()
  const checkOut = searchParams.get('checkOut') ? new Date(searchParams.get('checkOut')) : new Date(Date.now() + 3 * 86400000)
  const adults = +searchParams.get('adults') || 2
  const children = +searchParams.get('children') || 0
  const nights = calcNights(checkIn, checkOut)
  const discount = promoApplied ? 50 : 0
  const breakdown = calcPriceBreakdown(room, nights, discount)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name || '', email: user?.email || '', phone: user?.phone || '' }
  })

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'SAVE50') {
      setPromoApplied(true)
      toast.success('Promo code applied! $50 discount added.')
    } else {
      toast.error('Invalid promo code')
    }
  }

  const handlePayment = async (data) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    const ref = generateBookingRef()
    setBookingRef(ref)
    setStep(3)
    setLoading(false)
    toast.success('Booking confirmed! 🎉')
  }

  return (
    <>
      <Helmet><title>Book Your Room - TravelTour Hotel</title></Helmet>

      <div className="min-h-screen bg-cream pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <p className="section-subtitle">Secure Booking</p>
            <h1 className="font-serif text-4xl font-bold text-primary">Complete Your Reservation</h1>
          </div>

          <StepIndicator current={step} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">

                {/* Step 0: Review */}
                {step === 0 && (
                  <motion.div key="step0"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="bg-white shadow-card p-8"
                  >
                    <h2 className="font-serif text-2xl font-semibold mb-6">Review Your Selection</h2>

                    {/* Room Summary */}
                    <div className="flex gap-5 p-5 bg-cream mb-6">
                      <img src={room.images[0]?.url} alt={room.name} className="w-28 h-20 object-cover shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs tracking-widest uppercase text-gold mb-1">{room.type.replace('_', ' ')}</p>
                        <h3 className="font-serif text-lg font-semibold">{room.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">{room.bedType} Bed · {room.view} View · {room.sizeSqft} sqft</p>
                      </div>
                    </div>

                    {/* Booking Info */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      {[
                        { label: 'Check In', value: formatDate(checkIn) },
                        { label: 'Check Out', value: formatDate(checkOut) },
                        { label: 'Nights', value: nights },
                        { label: 'Guests', value: `${adults} adults${children > 0 ? `, ${children} children` : ''}` },
                      ].map(item => (
                        <div key={item.label} className="text-center p-4 border border-gray-100">
                          <p className="text-xs tracking-widest uppercase text-gold mb-1">{item.label}</p>
                          <p className="font-medium text-sm">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Promo Code */}
                    <div className="mb-6">
                      <label className="text-xs tracking-widest uppercase text-gray-400 mb-2 block">Promo Code</label>
                      <div className="flex gap-2">
                        <input type="text" value={promoCode} onChange={e => setPromoCode(e.target.value)}
                          placeholder="Enter code (try: SAVE50)"
                          className="input-field flex-1"
                          disabled={promoApplied} />
                        <button onClick={handleApplyPromo} disabled={promoApplied}
                          className="border border-gold text-gold px-5 py-2 text-sm hover:bg-gold hover:text-white transition-colors disabled:opacity-50">
                          {promoApplied ? '✓ Applied' : 'Apply'}
                        </button>
                      </div>
                    </div>

                    <button onClick={() => setStep(1)} className="btn-gold w-full justify-center">
                      Continue to Guest Details
                    </button>
                  </motion.div>
                )}

                {/* Step 1: Guest Info */}
                {step === 1 && (
                  <motion.div key="step1"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="bg-white shadow-card p-8"
                  >
                    <h2 className="font-serif text-2xl font-semibold mb-6">Guest Information</h2>

                    {!isAuthenticated && (
                      <div className="bg-gold/10 border border-gold/30 p-4 mb-6 text-sm">
                        <p className="text-primary">
                          <button onClick={() => dispatch(openLoginModal())} className="text-gold font-medium hover:underline">Sign in</button>
                          {' '}to auto-fill your details and earn loyalty points with this booking.
                        </p>
                      </div>
                    )}

                    <form className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Full Name *</label>
                          <input type="text" {...register('name', { required: true })}
                            className="input-field" placeholder="John Doe" />
                          {errors.name && <p className="text-red-500 text-xs mt-1">Required</p>}
                        </div>
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Email Address *</label>
                          <input type="email" {...register('email', { required: true })}
                            className="input-field" placeholder="john@email.com" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Phone Number</label>
                          <input type="tel" {...register('phone')}
                            className="input-field" placeholder="+880 1700-000000" />
                        </div>
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Country</label>
                          <select {...register('country')} className="input-field">
                            <option>Bangladesh</option>
                            <option>United States</option>
                            <option>United Kingdom</option>
                            <option>India</option>
                            <option>Singapore</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Special Requests</label>
                        <textarea {...register('specialRequests')} rows={3}
                          className="input-field resize-none"
                          placeholder="Any special requests, dietary needs, accessibility requirements..." />
                      </div>
                    </form>

                    <div className="flex gap-4 mt-6">
                      <button onClick={() => setStep(0)} className="btn-outline flex-1 justify-center">Back</button>
                      <button onClick={() => setStep(2)} className="btn-gold flex-1 justify-center">Continue to Payment</button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                  <motion.div key="step2"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="bg-white shadow-card p-8"
                  >
                    <h2 className="font-serif text-2xl font-semibold mb-6">Payment</h2>

                    {/* Payment Methods */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {PAYMENT_METHODS.map(pm => (
                        <button key={pm.id} onClick={() => setSelectedPayment(pm.id)}
                          className={`flex items-center gap-3 p-4 border-2 text-left transition-all ${
                            selectedPayment === pm.id ? 'border-gold bg-gold/5' : 'border-gray-100 hover:border-gold/50'
                          }`}>
                          <span className="text-xl">{pm.icon}</span>
                          <span className="text-sm font-medium">{pm.label}</span>
                          {selectedPayment === pm.id && <FiCheck size={14} className="text-gold ml-auto" />}
                        </button>
                      ))}
                    </div>

                    {/* Card Form */}
                    {selectedPayment === 'stripe' && (
                      <div className="space-y-4 p-6 bg-cream mb-6">
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Card Number</label>
                          <input type="text" className="input-field" placeholder="4242 4242 4242 4242" maxLength={19} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Expiry</label>
                            <input type="text" className="input-field" placeholder="MM / YY" maxLength={7} />
                          </div>
                          <div>
                            <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">CVC</label>
                            <input type="text" className="input-field" placeholder="123" maxLength={3} />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Cardholder Name</label>
                          <input type="text" className="input-field" placeholder="John Doe" />
                        </div>
                      </div>
                    )}

                    {selectedPayment !== 'stripe' && (
                      <div className="text-center py-8 bg-cream mb-6">
                        <p className="text-2xl mb-2">{PAYMENT_METHODS.find(p => p.id === selectedPayment)?.icon}</p>
                        <p className="text-sm text-gray-500">You'll be redirected to {PAYMENT_METHODS.find(p => p.id === selectedPayment)?.label} to complete payment.</p>
                      </div>
                    )}

                    <div className="flex items-start gap-2 mb-6 text-xs text-gray-400">
                      <FiCheck size={14} className="text-green-500 mt-0.5 shrink-0" />
                      <p>Your payment is secured with 256-bit SSL encryption. We never store your card details.</p>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={() => setStep(1)} className="btn-outline flex-1 justify-center">Back</button>
                      <button onClick={handlePayment} disabled={loading}
                        className="btn-gold flex-1 justify-center disabled:opacity-70">
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                          </span>
                        ) : `Pay ${formatCurrency(breakdown.totalPrice)}`}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Confirmation */}
                {step === 3 && (
                  <motion.div key="step3"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="bg-white shadow-card p-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <FiCheck size={36} className="text-green-500" />
                    </motion.div>

                    <h2 className="font-serif text-3xl font-bold text-primary mb-2">Booking Confirmed!</h2>
                    <p className="text-gray-500 mb-6">Your reservation has been successfully made.</p>

                    <div className="bg-cream p-6 mb-6 text-left">
                      <div className="text-center mb-4">
                        <p className="text-xs tracking-widest uppercase text-gray-400 mb-1">Booking Reference</p>
                        <p className="font-mono text-2xl font-bold text-gold">{bookingRef}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><p className="text-gray-400 text-xs">Room</p><p className="font-medium">{room.name}</p></div>
                        <div><p className="text-gray-400 text-xs">Nights</p><p className="font-medium">{nights} nights</p></div>
                        <div><p className="text-gray-400 text-xs">Check In</p><p className="font-medium">{formatDate(checkIn)}</p></div>
                        <div><p className="text-gray-400 text-xs">Check Out</p><p className="font-medium">{formatDate(checkOut)}</p></div>
                        <div><p className="text-gray-400 text-xs">Guests</p><p className="font-medium">{adults + children}</p></div>
                        <div><p className="text-gray-400 text-xs">Total Paid</p><p className="font-bold text-gold">{formatCurrency(breakdown.totalPrice)}</p></div>
                      </div>
                    </div>

                    {isAuthenticated && (
                      <div className="bg-gold/10 border border-gold/20 p-4 mb-6 text-sm text-left">
                        <p className="font-medium text-primary mb-1">🎉 Loyalty Points Earned</p>
                        <p className="text-gray-500">You've earned <span className="text-gold font-bold">{Math.floor(breakdown.totalPrice / 10)} points</span> from this booking!</p>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button className="btn-outline flex items-center gap-2">
                        <FiDownload size={14} /> Download Invoice
                      </button>
                      <button className="btn-gold flex items-center gap-2">
                        <FiMail size={14} /> Email Confirmation
                      </button>
                    </div>

                    <button onClick={() => navigate('/dashboard/my-bookings')}
                      className="mt-4 text-sm text-gray-400 hover:text-gold transition-colors">
                      View in My Bookings →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white shadow-card p-6 sticky top-24">
                <h3 className="font-serif text-lg font-semibold mb-4">Booking Summary</h3>
                <img src={room.images[0]?.url} alt={room.name} className="w-full h-36 object-cover mb-4" />
                <h4 className="font-serif text-base font-semibold mb-1">{room.name}</h4>
                <p className="text-xs text-gray-400 mb-4">{room.bedType} · {room.view} View</p>

                <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-gray-500">
                    <span>{formatDate(checkIn, 'MMM dd')} → {formatDate(checkOut, 'MMM dd')}</span>
                    <span>{nights} nights</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>{formatCurrency(breakdown.pricePerNight)} × {nights}</span>
                    <span>{formatCurrency(breakdown.basePrice)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Service + Tax</span>
                    <span>{formatCurrency(breakdown.serviceCharge + breakdown.taxAmount)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Cleaning fee</span>
                    <span>{formatCurrency(breakdown.cleaningFee)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo discount</span>
                      <span>−{formatCurrency(50)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-primary border-t border-gray-100 pt-2">
                    <span>Total</span>
                    <span className="text-gold text-lg">{formatCurrency(breakdown.totalPrice)}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400 flex items-start gap-2">
                    <FiCheck size={12} className="text-green-500 mt-0.5 shrink-0" />
                    Free cancellation up to 48 hours before check-in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
