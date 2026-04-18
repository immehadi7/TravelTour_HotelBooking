import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiX, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { closeLoginModal, openRegisterModal } from '../../store/slices/uiSlice'
import { setCredentials } from '../../store/slices/authSlice'

export default function LoginModal() {
  const dispatch = useDispatch()
  const { loginModalOpen } = useSelector(s => s.ui)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(r => setTimeout(r, 1200))
      // Mock successful login
      dispatch(setCredentials({
        user: { name: 'John Doe', email: data.email, role: 'user', loyaltyTier: 'gold' },
        token: 'mock-jwt-token',
      }))
      dispatch(closeLoginModal())
      toast.success('Welcome back!')
    } catch (err) {
      toast.error('Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {loginModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[100] backdrop-blur-sm"
            onClick={() => dispatch(closeLoginModal())}
          />
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md bg-white"
          >
            {/* Header */}
            <div className="relative bg-primary px-8 py-10 text-center">
              <button
                onClick={() => dispatch(closeLoginModal())}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              >
                <FiX size={20} />
              </button>
              <p className="text-gold text-xs tracking-widest uppercase mb-2">Welcome Back</p>
              <h2 className="font-serif text-3xl text-white">Sign In</h2>
            </div>

            {/* Form */}
            <div className="px-8 py-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                      })}
                      className="input-field pl-11"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
                      className="input-field pl-11 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
                    >
                      {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-gold" />
                    <span className="text-gray-500">Remember me</span>
                  </label>
                  <button type="button" className="text-gold hover:underline">Forgot password?</button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full justify-center mt-6 disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : 'Sign In'}
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100" />
                </div>
                <div className="relative text-center">
                  <span className="bg-white px-3 text-xs text-gray-400">or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['Google', 'Facebook'].map((p) => (
                  <button key={p} className="border border-gray-200 py-2.5 text-sm text-gray-600 hover:border-gold hover:text-gold transition-colors">
                    {p}
                  </button>
                ))}
              </div>

              <p className="text-center text-sm text-gray-400 mt-6">
                Don't have an account?{' '}
                <button
                  onClick={() => { dispatch(closeLoginModal()); dispatch(openRegisterModal()) }}
                  className="text-gold font-medium hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
