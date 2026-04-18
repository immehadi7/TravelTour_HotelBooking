import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiX, FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { closeRegisterModal, openLoginModal } from '../../store/slices/uiSlice'
import { setCredentials } from '../../store/slices/authSlice'

export default function RegisterModal() {
  const dispatch = useDispatch()
  const { registerModalOpen } = useSelector(s => s.ui)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const password = watch('password')

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 1200))
      dispatch(setCredentials({
        user: { name: data.name, email: data.email, role: 'user', loyaltyTier: 'silver' },
        token: 'mock-jwt-token',
      }))
      dispatch(closeRegisterModal())
      toast.success('Account created! Welcome to TravelTour!')
    } catch (err) {
      toast.error('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {registerModalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[100] backdrop-blur-sm"
            onClick={() => dispatch(closeRegisterModal())}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md bg-white max-h-[90vh] overflow-y-auto"
          >
            <div className="relative bg-primary px-8 py-10 text-center">
              <button
                onClick={() => dispatch(closeRegisterModal())}
                className="absolute top-4 right-4 text-white/50 hover:text-white"
              >
                <FiX size={20} />
              </button>
              <p className="text-gold text-xs tracking-widest uppercase mb-2">Join Us</p>
              <h2 className="font-serif text-3xl text-white">Create Account</h2>
            </div>

            <div className="px-8 py-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Full Name</label>
                  <div className="relative">
                    <FiUser size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="John Doe"
                      {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
                      className="input-field pl-11"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Email Address</label>
                  <div className="relative">
                    <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" placeholder="your@email.com"
                      {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                      className="input-field pl-11"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Phone (optional)</label>
                  <div className="relative">
                    <FiPhone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" placeholder="+880 1700-000000"
                      {...register('phone')}
                      className="input-field pl-11"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Password</label>
                  <div className="relative">
                    <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                      {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Min 8 characters' } })}
                      className="input-field pl-11 pr-11"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
                      {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Confirm Password</label>
                  <div className="relative">
                    <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="password" placeholder="••••••••"
                      {...register('confirmPassword', {
                        required: 'Please confirm password',
                        validate: v => v === password || 'Passwords do not match'
                      })}
                      className="input-field pl-11"
                    />
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>

                <label className="flex items-start gap-2 text-xs text-gray-500 cursor-pointer">
                  <input type="checkbox" className="accent-gold mt-0.5" required />
                  <span>I agree to the <button type="button" className="text-gold hover:underline">Terms & Conditions</button> and <button type="button" className="text-gold hover:underline">Privacy Policy</button></span>
                </label>

                <button type="submit" disabled={loading} className="btn-gold w-full justify-center mt-2 disabled:opacity-70">
                  {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
                </button>
              </form>

              <p className="text-center text-sm text-gray-400 mt-6">
                Already have an account?{' '}
                <button onClick={() => { dispatch(closeRegisterModal()); dispatch(openLoginModal()) }}
                  className="text-gold font-medium hover:underline">
                  Sign In
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
