import { motion } from 'framer-motion'
import { useSelector } from 'react-redux'
import { FiAward, FiGift, FiArrowRight, FiStar, FiTrendingUp } from 'react-icons/fi'
import toast from 'react-hot-toast'

const TIER_PERKS = {
  silver: ['5% discount on direct bookings', 'Free room upgrade (subject to availability)', 'Late checkout until 1 PM'],
  gold: ['10% discount on all bookings', 'Complimentary breakfast for 2', 'Free room upgrade guaranteed', 'Late checkout until 3 PM', 'Priority check-in'],
  platinum: ['15% discount on all bookings', 'Complimentary breakfast & minibar', 'Suite upgrade guaranteed', 'Late checkout until 6 PM', 'Airport transfer included', 'Dedicated concierge'],
}

const REWARDS_CATALOG = [
  { id: 1, title: 'Free Night Stay', description: 'Redeem for 1 complimentary night in a Classic Comfort room', points: 500, icon: '🛏️' },
  { id: 2, title: 'Spa Treatment', description: '60-minute full-body massage or facial of your choice', points: 300, icon: '💆' },
  { id: 3, title: 'Room Upgrade', description: 'Upgrade to the next room category on your next booking', points: 200, icon: '⬆️' },
  { id: 4, title: '$50 Dining Credit', description: 'Use at any of our restaurants or bar', points: 150, icon: '🍽️' },
  { id: 5, title: 'Airport Transfer', description: 'Complimentary one-way airport pick-up or drop-off', points: 100, icon: '🚗' },
  { id: 6, title: '$25 Discount', description: 'Instant $25 off your next booking', points: 75, icon: '💰' },
]

const POINTS_HISTORY = [
  { id: 1, action: 'earned', description: 'Booking HTL-20260418-A2B3', points: 144, date: '2026-04-18' },
  { id: 2, action: 'earned', description: 'Booking HTL-20260320-C4D5', points: 53, date: '2026-03-20' },
  { id: 3, action: 'redeemed', description: 'Room upgrade reward', points: -200, date: '2026-02-10' },
  { id: 4, action: 'earned', description: 'Bonus — Referral reward', points: 50, date: '2026-01-15' },
  { id: 5, action: 'earned', description: 'Booking HTL-20260110-E6F7', points: 85, date: '2026-01-10' },
]

export default function LoyaltyPage() {
  const { user } = useSelector(s => s.auth)
  const points = user?.loyaltyPoints ?? 482
  const tier = user?.loyaltyTier ?? 'gold'

  const TIER_THRESHOLD = { silver: 0, gold: 500, platinum: 2000 }
  const nextTier = tier === 'platinum' ? null : tier === 'gold' ? 'platinum' : 'gold'
  const nextThreshold = nextTier ? TIER_THRESHOLD[nextTier] : null
  const progress = nextThreshold ? Math.min(100, Math.round((points / nextThreshold) * 100)) : 100

  const handleRedeem = (reward) => {
    if (points < reward.points) {
      toast.error(`You need ${reward.points - points} more points`)
      return
    }
    toast.success(`Redeemed: ${reward.title}!`)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-primary mb-1">Loyalty & Rewards</h1>
        <p className="text-gray-500">Earn points on every stay and redeem for exclusive rewards.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Points Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-primary via-gray-900 to-primary rounded-xl p-7 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gold/10 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-full translate-y-16 -translate-x-16" />
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/50 text-xs tracking-widest uppercase mb-1">Member Since 2024</p>
                <p className="font-serif text-xl font-bold">{user?.name || 'John Doe'}</p>
              </div>
              <span className={`px-3 py-1 text-xs font-bold tracking-widest uppercase rounded ${
                tier === 'platinum' ? 'bg-purple-500/30 text-purple-300' :
                tier === 'gold' ? 'bg-gold/30 text-gold' :
                'bg-gray-500/30 text-gray-300'
              }`}>
                {tier}
              </span>
            </div>

            <div className="mb-4">
              <p className="text-white/50 text-xs mb-1">Total Points</p>
              <p className="font-serif text-5xl font-bold text-gold">{points.toLocaleString()}</p>
              <p className="text-white/40 text-xs mt-1">≈ ${(points / 100).toFixed(2)} redemption value</p>
            </div>

            {nextTier && (
              <div>
                <div className="flex justify-between text-xs text-white/50 mb-2">
                  <span>Progress to {nextTier.charAt(0).toUpperCase() + nextTier.slice(1)}</span>
                  <span>{points} / {nextThreshold}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-white/30 text-xs mt-2">
                  {(nextThreshold - points).toLocaleString()} more points to {nextTier}
                </p>
              </div>
            )}
            {!nextTier && (
              <p className="text-gold text-sm font-medium">🏆 You've reached the highest tier!</p>
            )}
          </div>
        </div>

        {/* Tier Perks */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-card p-6">
          <h2 className="font-serif text-xl font-semibold mb-4 flex items-center gap-2">
            <FiAward className="text-gold" /> Your {tier.charAt(0).toUpperCase() + tier.slice(1)} Perks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(TIER_PERKS[tier] || []).map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 p-3 bg-gold/5 border border-gold/20 rounded"
              >
                <FiStar size={14} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-gray-600">{perk}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 pt-5 border-t border-gray-100">
            <div className="flex items-center gap-6">
              {['silver', 'gold', 'platinum'].map(t => (
                <div key={t} className={`text-center ${t === tier ? 'opacity-100' : 'opacity-30'}`}>
                  <p className={`text-lg font-bold ${t === 'gold' ? 'text-gold' : t === 'platinum' ? 'text-purple-500' : 'text-gray-400'}`}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </p>
                  <p className="text-xs text-gray-400">{TIER_THRESHOLD[t] === 0 ? '0 pts' : `${TIER_THRESHOLD[t]}+ pts`}</p>
                </div>
              ))}
              <div className="flex-1 h-1 bg-gradient-to-r from-gray-300 via-gold to-purple-400 rounded-full ml-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Rewards Catalog */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold mb-5 flex items-center gap-2">
          <FiGift className="text-gold" /> Rewards Catalog
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REWARDS_CATALOG.map((reward, i) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`bg-white rounded-lg shadow-card p-5 flex flex-col justify-between ${
                points < reward.points ? 'opacity-60' : ''
              }`}
            >
              <div>
                <div className="text-3xl mb-3">{reward.icon}</div>
                <h3 className="font-semibold text-primary mb-1">{reward.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{reward.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <p className="font-bold text-gold text-lg">{reward.points.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">points</p>
                </div>
                <button
                  onClick={() => handleRedeem(reward)}
                  disabled={points < reward.points}
                  className={`flex items-center gap-1.5 text-sm px-4 py-2 transition-all ${
                    points >= reward.points
                      ? 'bg-gold text-white hover:bg-gold-dark'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Redeem <FiArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Points History */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
          <FiTrendingUp className="text-gold" />
          <h2 className="font-semibold text-primary">Points History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-400 tracking-wide">
                <th className="text-left px-6 py-3">Description</th>
                <th className="text-left px-6 py-3">Date</th>
                <th className="text-right px-6 py-3">Points</th>
              </tr>
            </thead>
            <tbody>
              {POINTS_HISTORY.map(h => (
                <tr key={h.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">{h.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{h.date}</td>
                  <td className={`px-6 py-4 text-sm font-bold text-right ${h.action === 'earned' ? 'text-green-600' : 'text-red-500'}`}>
                    {h.action === 'earned' ? '+' : ''}{h.points.toLocaleString()} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
