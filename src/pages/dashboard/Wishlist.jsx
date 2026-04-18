import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiPlus, FiTrash2, FiShare2, FiX, FiStar, FiBell } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { ROOMS } from '../../utils/mockData'
import { formatCurrency } from '../../utils/helpers'

const MOCK_WISHLISTS = [
  {
    id: 'w1',
    name: 'Honeymoon Ideas',
    shareToken: 'abc123',
    rooms: [
      { room: ROOMS[0], priceAlert: true, addedAt: '2026-03-10' },
      { room: ROOMS[3], priceAlert: false, addedAt: '2026-03-15' },
    ],
  },
  {
    id: 'w2',
    name: 'Business Trips',
    shareToken: 'def456',
    rooms: [
      { room: ROOMS[1], priceAlert: false, addedAt: '2026-04-01' },
    ],
  },
]

function WishlistCard({ item, onRemove, onToggleAlert }) {
  const navigate = useNavigate()
  const { room, priceAlert, addedAt } = item
  const price = room.discountPrice || room.pricePerNight

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-lg shadow-card overflow-hidden group"
    >
      <div className="relative h-44 overflow-hidden cursor-pointer" onClick={() => navigate(`/rooms/${room.slug}`)}>
        <img src={room.images[0]?.url} alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <button
          onClick={e => { e.stopPropagation(); onRemove() }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center text-red-500 transition-colors"
        >
          <FiX size={14} />
        </button>
        <div className="absolute top-3 left-3 bg-white/95 px-2 py-1 flex items-center gap-1">
          <FiStar size={11} className="text-gold fill-current" />
          <span className="text-xs font-semibold">{room.averageRating}</span>
        </div>
      </div>

      <div className="p-4">
        <p className="text-xs tracking-widest uppercase text-gold mb-1">{room.type.replace('_', ' ')}</p>
        <h3 className="font-serif text-base font-semibold text-primary mb-1 cursor-pointer hover:text-gold transition-colors"
          onClick={() => navigate(`/rooms/${room.slug}`)}>
          {room.name}
        </h3>
        <p className="text-xs text-gray-400 mb-3">{room.view} View · {room.sizeSqft} sqft · {room.bedType}</p>

        <div className="flex items-center justify-between">
          <div>
            {room.discountPrice && (
              <p className="text-xs text-gray-400 line-through">{formatCurrency(room.pricePerNight)}</p>
            )}
            <p className="font-bold text-gold">{formatCurrency(price)}<span className="text-xs text-gray-400 font-normal">/night</span></p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleAlert}
              title={priceAlert ? 'Price alert on' : 'Enable price alert'}
              className={`w-7 h-7 flex items-center justify-center transition-colors ${
                priceAlert ? 'text-gold' : 'text-gray-300 hover:text-gold'
              }`}
            >
              <FiBell size={15} className={priceAlert ? 'fill-current' : ''} />
            </button>
            <button
              onClick={() => navigate(`/booking?room=${room.slug}`)}
              className="text-xs bg-gold text-white px-3 py-1.5 hover:bg-gold-dark transition-colors"
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Wishlist() {
  const [wishlists, setWishlists] = useState(MOCK_WISHLISTS)
  const [activeList, setActiveList] = useState('w1')
  const [newListName, setNewListName] = useState('')
  const [showNewList, setShowNewList] = useState(false)

  const current = wishlists.find(w => w.id === activeList)

  const createList = () => {
    if (!newListName.trim()) return
    const newList = {
      id: `w${Date.now()}`,
      name: newListName,
      shareToken: Math.random().toString(36).slice(2),
      rooms: [],
    }
    setWishlists(prev => [...prev, newList])
    setActiveList(newList.id)
    setNewListName('')
    setShowNewList(false)
    toast.success('New list created!')
  }

  const removeRoom = (listId, roomSlug) => {
    setWishlists(prev => prev.map(w =>
      w.id === listId
        ? { ...w, rooms: w.rooms.filter(r => r.room.slug !== roomSlug) }
        : w
    ))
    toast.success('Removed from wishlist')
  }

  const toggleAlert = (listId, roomSlug) => {
    setWishlists(prev => prev.map(w =>
      w.id === listId
        ? { ...w, rooms: w.rooms.map(r => r.room.slug === roomSlug ? { ...r, priceAlert: !r.priceAlert } : r) }
        : w
    ))
  }

  const deleteList = (listId) => {
    if (wishlists.length <= 1) { toast.error("Can't delete your last list"); return }
    setWishlists(prev => prev.filter(w => w.id !== listId))
    setActiveList(wishlists.find(w => w.id !== listId)?.id)
    toast.success('List deleted')
  }

  const shareList = () => {
    navigator.clipboard.writeText(`${window.location.origin}/wishlist/${current?.shareToken}`)
    toast.success('Share link copied!')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary mb-1">My Wishlist</h1>
          <p className="text-gray-500">Save your favorite rooms for later.</p>
        </div>
        <button
          onClick={() => setShowNewList(true)}
          className="btn-gold flex items-center gap-2"
        >
          <FiPlus size={16} /> New List
        </button>
      </div>

      {/* New List Input */}
      <AnimatePresence>
        {showNewList && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-lg shadow-card p-4 mb-6 flex items-center gap-3"
          >
            <FiHeart size={18} className="text-gold shrink-0" />
            <input
              type="text"
              value={newListName}
              onChange={e => setNewListName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && createList()}
              placeholder="List name (e.g. Summer Vacation)"
              className="flex-1 text-sm border-b border-gray-200 focus:border-gold focus:outline-none py-1 transition-colors"
              autoFocus
            />
            <button onClick={createList} className="text-xs bg-gold text-white px-4 py-2 hover:bg-gold-dark transition-colors">Create</button>
            <button onClick={() => setShowNewList(false)} className="text-gray-400 hover:text-primary"><FiX size={16} /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Lists Sidebar */}
        <aside className="lg:w-56 shrink-0">
          <div className="bg-white rounded-lg shadow-card overflow-hidden">
            {wishlists.map(list => (
              <div
                key={list.id}
                onClick={() => setActiveList(list.id)}
                className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors border-b border-gray-50 last:border-0 ${
                  activeList === list.id ? 'bg-gold/10 border-l-2 border-l-gold' : 'hover:bg-gray-50'
                }`}
              >
                <div className="min-w-0">
                  <p className={`text-sm font-medium truncate ${activeList === list.id ? 'text-gold' : 'text-primary'}`}>
                    {list.name}
                  </p>
                  <p className="text-xs text-gray-400">{list.rooms.length} rooms</p>
                </div>
                {activeList === list.id && (
                  <button
                    onClick={e => { e.stopPropagation(); deleteList(list.id) }}
                    className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
                  >
                    <FiTrash2 size={13} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* Rooms Grid */}
        <div className="flex-1 min-w-0">
          {current && (
            <>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-primary">{current.name}</h2>
                  <p className="text-xs text-gray-400">{current.rooms.length} saved rooms</p>
                </div>
                <button
                  onClick={shareList}
                  className="flex items-center gap-2 text-sm border border-gray-200 text-gray-600 px-3 py-2 hover:border-gold hover:text-gold transition-colors"
                >
                  <FiShare2 size={14} /> Share List
                </button>
              </div>

              {current.rooms.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg shadow-card">
                  <FiHeart size={40} className="text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-400 mb-2">No rooms saved yet</p>
                  <p className="text-sm text-gray-300 mb-6">Browse rooms and click the heart icon to save them here</p>
                  <button onClick={() => window.location.href = '/rooms'} className="btn-gold">Browse Rooms</button>
                </div>
              ) : (
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  <AnimatePresence>
                    {current.rooms.map(item => (
                      <WishlistCard
                        key={item.room.slug}
                        item={item}
                        onRemove={() => removeRoom(current.id, item.room.slug)}
                        onToggleAlert={() => toggleAlert(current.id, item.room.slug)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
