import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    toast.success("Message sent! We'll get back to you within 24 hours.")
    reset()
    setLoading(false)
  }

  return (
    <>
      <Helmet><title>Contact Us - TravelTour Hotel</title></Helmet>

      {/* Hero */}
      <div className="relative h-64 flex items-end">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&q=80" alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-20">
          <p className="text-gold text-xs tracking-widest uppercase mb-2">Get In Touch</p>
          <h1 className="font-serif text-5xl text-white font-bold">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="section-subtitle">Contact Information</p>
              <h2 className="font-serif text-3xl font-bold mb-4">We'd Love To Hear From You</h2>
              <div className="gold-divider" />
            </div>

            {[
              { icon: FiMapPin, title: 'Address', content: '123 Luxury Boulevard\nDhaka 1216, Bangladesh' },
              { icon: FiPhone, title: 'Phone', content: '+880 1700-000000\n+880 1800-000000' },
              { icon: FiMail, title: 'Email', content: 'info@traveltourhotel.com\nreservations@traveltourhotel.com' },
              { icon: FiClock, title: 'Reception Hours', content: 'Open 24 Hours, 7 Days a Week' },
            ].map(item => (
              <div key={item.title} className="flex gap-4">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-primary mb-1">{item.title}</p>
                  <p className="text-gray-500 text-sm whitespace-pre-line">{item.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white shadow-card p-8">
            <h3 className="font-serif text-2xl font-semibold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Your Name *</label>
                  <input type="text" {...register('name', { required: true })} className="input-field" placeholder="John Doe" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">Required</p>}
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Email Address *</label>
                  <input type="email" {...register('email', { required: true })} className="input-field" placeholder="john@email.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">Required</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Phone Number</label>
                  <input type="tel" {...register('phone')} className="input-field" placeholder="+880..." />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Subject *</label>
                  <select {...register('subject', { required: true })} className="input-field">
                    <option value="">Select Subject</option>
                    <option>Room Inquiry</option>
                    <option>Booking Issue</option>
                    <option>Events & Weddings</option>
                    <option>Spa & Wellness</option>
                    <option>General Inquiry</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-400 mb-1 block">Message *</label>
                <textarea {...register('message', { required: true, minLength: 10 })} rows={5}
                  className="input-field resize-none"
                  placeholder="How can we help you?" />
                {errors.message && <p className="text-red-500 text-xs mt-1">Please enter your message (min 10 chars)</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-gold disabled:opacity-70 flex items-center gap-2">
                {loading
                  ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <><FiSend size={14} /> Send Message</>
                }
              </button>
            </form>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-12 h-80 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <FiMapPin size={36} className="mx-auto mb-2 text-gold" />
            <p className="text-sm">Interactive map would be embedded here</p>
            <p className="text-xs">123 Luxury Boulevard, Dhaka 1216, Bangladesh</p>
          </div>
        </div>
      </div>
    </>
  )
}
