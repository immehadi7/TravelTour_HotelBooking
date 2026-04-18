import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiFilter, FiGrid, FiList, FiStar, FiUsers, FiMaximize, FiHeart, FiX } from 'react-icons/fi'
import { ROOMS } from '../utils/mockData'
import { formatCurrency } from '../utils/helpers'

const ROOM_TYPES = ['All', 'basic', 'deluxe', 'luxury', 'vip_lounge', 'suite', 'villa']
const AMENITIES = ['Free WiFi', 'Pool Access', 'Spa Access', 'Gym Access', 'Butler Service', 'Room Service']

function RoomCard({ room, view }) {
  const navigate = useNavigate()
  const [wishlisted, setWishlisted] = useState(false)
  const price = room.discountPrice || room.pricePerNight

  if (view === 'list') {
    return (
      <motion.div
        layout
        className="bg-white shadow-card hover:shadow-card-hover transition-all duration-300 flex overflow-hidden cursor-pointer"
        onClick={() => navigate(`/rooms/${room.slug}`)}
      >
        <div className="relative w-64 shrink-0 overflow-hidden">
          <img src={room.images[0]?.url} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          {room.discountPrice && <span className="absolute top-3 left-3 bg-gold text-white text-xs px-2 py-1">DEAL</span>}
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs tracking-widest uppercase text-gold mb-1">{room.type.replace('_', ' ')}</p>
                <h3 className="font-serif text-xl font-semibold text-primary">{room.name}</h3>
              </div>
              <button onClick={e => { e.stopPropagation(); setWishlisted(!wishlisted) }}>
                <FiHeart size={18} className={wishlisted ? 'text-red-500 fill-current' : 'text-gray-300 hover:text-red-500'} />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">{room.shortDescription}</p>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1"><FiUsers size={12} /> {room.maxGuests} guests</span>
              <span className="flex items-center gap-1"><FiMaximize size={12} /> {room.sizeSqft} sqft</span>
              <span>{room.bedType}</span>
              <span>{room.view} View</span>
            </div>
          </div>
          <div className="flex items-end justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1">
              <FiStar size={12} className="text-gold fill-current" />
              <span className="text-sm font-semibold">{room.averageRating}</span>
              <span className="text-xs text-gray-400">({room.numReviews} reviews)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                {room.discountPrice && <p className="text-xs text-gray-400 line-through">{formatCurrency(room.pricePerNight)}</p>}
                <p className="font-serif text-2xl font-bold text-gold">{formatCurrency(price)}<span className="text-sm font-normal text-gray-400">/night</span></p>
              </div>
              <button
                onClick={e => { e.stopPropagation(); navigate(`/booking?room=${room.slug}`) }}
                className="btn-gold"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      className="group bg-white shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer"
      onClick={() => navigate(`/rooms/${room.slug}`)}
    >
      <div className="relative h-56 overflow-hidden">
        <img src={room.images[0]?.url} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        {room.discountPrice && <span className="absolute top-3 left-3 bg-gold text-white text-xs px-2 py-1">DEAL</span>}
        <div className="absolute top-3 right-3 flex gap-2">
          <span className="bg-white/95 text-xs px-2 py-1 flex items-center gap-1">
            <FiStar size={10} className="text-gold fill-current" /> {room.averageRating}
          </span>
          <button
            onClick={e => { e.stopPropagation(); setWishlisted(!wishlisted) }}
            className="bg-white/95 w-7 h-7 flex items-center justify-center"
          >
            <FiHeart size={13} className={wishlisted ? 'text-red-500 fill-current' : 'text-gray-500'} />
          </button>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs tracking-widest uppercase text-gold mb-1">{room.type.replace('_', ' ')}</p>
        <h3 className="font-serif text-lg font-semibold text-primary mb-2 group-hover:text-gold transition-colors">{room.name}</h3>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1"><FiUsers size={11} /> {room.maxGuests}</span>
          <span className="flex items-center gap-1"><FiMaximize size={11} /> {room.sizeSqft} sqft</span>
          <span>{room.bedType}</span>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            {room.discountPrice && <p className="text-xs text-gray-400 line-through">{formatCurrency(room.pricePerNight)}</p>}
            <p className="font-serif text-xl font-bold text-gold">{formatCurrency(price)}<span className="text-xs font-normal text-gray-400">/night</span></p>
          </div>
          <button
            onClick={e => { e.stopPropagation(); navigate(`/booking?room=${room.slug}`) }}
            className="text-xs border border-gold text-gold px-4 py-2 hover:bg-gold hover:text-white transition-colors"
          >
            Book
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function RoomsPage() {
  const [view, setView] = useState('grid')
  const [selectedType, setSelectedType] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let rooms = [...ROOMS]
    if (selectedType !== 'All') rooms = rooms.filter(r => r.type === selectedType)
    rooms = rooms.filter(r => {
      const price = r.discountPrice || r.pricePerNight
      return price >= priceRange[0] && price <= priceRange[1]
    })
    if (minRating > 0) rooms = rooms.filter(r => r.averageRating >= minRating)
    if (selectedAmenities.length > 0) {
      rooms = rooms.filter(r =>
        selectedAmenities.every(a => r.amenities.some(ra => ra.amenity.toLowerCase().includes(a.toLowerCase())))
      )
    }
    if (sortBy === 'price-asc') rooms.sort((a, b) => (a.discountPrice || a.pricePerNight) - (b.discountPrice || b.pricePerNight))
    else if (sortBy === 'price-desc') rooms.sort((a, b) => (b.discountPrice || b.pricePerNight) - (a.discountPrice || a.pricePerNight))
    else if (sortBy === 'rating') rooms.sort((a, b) => b.averageRating - a.averageRating)
    else rooms.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    return rooms
  }, [selectedType, priceRange, selectedAmenities, minRating, sortBy])

  const toggleAmenity = (a) => {
    setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a])
  }

  const clearFilters = () => {
    setSelectedType('All')
    setPriceRange([0, 1000])
    setSelectedAmenities([])
    setMinRating(0)
  }

  const activeFilterCount = (selectedType !== 'All' ? 1 : 0) + selectedAmenities.length + (minRating > 0 ? 1 : 0)

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Type */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-semibold mb-4">Room Type</h3>
        <div className="space-y-2">
          {ROOM_TYPES.map(t => (
            <button key={t} onClick={() => setSelectedType(t)}
              className={`block w-full text-left text-sm py-1.5 transition-colors ${selectedType === t ? 'text-gold font-medium' : 'text-gray-500 hover:text-primary'}`}>
              {t === 'All' ? 'All Types' : t.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-semibold mb-4">
          Price Range: <span className="text-gold">${priceRange[0]}–${priceRange[1]}</span>
        </h3>
        <input type="range" min="0" max="1000" value={priceRange[1]}
          onChange={e => setPriceRange([priceRange[0], +e.target.value])}
          className="w-full accent-gold" />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$0</span><span>$1000</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-semibold mb-4">Minimum Rating</h3>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map(r => (
            <button key={r} onClick={() => setMinRating(r)}
              className={`text-xs px-3 py-1.5 border transition-colors ${minRating === r ? 'bg-gold text-white border-gold' : 'border-gray-200 text-gray-500 hover:border-gold'}`}>
              {r === 0 ? 'Any' : `${r}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-semibold mb-4">Amenities</h3>
        <div className="space-y-2">
          {AMENITIES.map(a => (
            <label key={a} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={selectedAmenities.includes(a)}
                onChange={() => toggleAmenity(a)} className="accent-gold" />
              <span className="text-sm text-gray-500">{a}</span>
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700">
          <FiX size={14} /> Clear All Filters
        </button>
      )}
    </div>
  )

  return (
    <>
      <Helmet>
        <title>Our Rooms - TravelTour Hotel</title>
      </Helmet>

      {/* Page Hero */}
      <div className="relative h-48 sm:h-64 bg-primary flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80"
            alt="Rooms" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <p className="text-gold text-xs tracking-widest uppercase mb-2">Accommodations</p>
          <h1 className="font-serif text-4xl text-white font-bold">Our Rooms</h1>
          <p className="text-white/50 text-sm mt-1">Home → Rooms</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24">
              <h2 className="font-serif text-xl font-semibold mb-6">Filter Rooms</h2>
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-primary">{filtered.length}</span> rooms found
                {activeFilterCount > 0 && <span className="ml-2 text-gold">({activeFilterCount} filters)</span>}
              </p>
              <div className="flex items-center gap-4">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="lg:hidden flex items-center gap-2 text-sm border border-gray-200 px-3 py-2 hover:border-gold hover:text-gold transition-colors"
                >
                  <FiFilter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>

                {/* Sort */}
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 px-3 py-2 focus:outline-none focus:border-gold">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating">Top Rated</option>
                </select>

                {/* View Toggle */}
                <div className="flex border border-gray-200">
                  <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-gold text-white' : 'text-gray-400 hover:text-gold'}`}>
                    <FiGrid size={16} />
                  </button>
                  <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-gold text-white' : 'text-gray-400 hover:text-gold'}`}>
                    <FiList size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Filters */}
            {filtersOpen && (
              <div className="lg:hidden bg-cream p-6 mb-6">
                <FilterSidebar />
              </div>
            )}

            {/* Rooms Grid/List */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-2">No rooms match your filters</p>
                <button onClick={clearFilters} className="btn-gold mt-4">Clear Filters</button>
              </div>
            ) : (
              <motion.div
                layout
                className={view === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-6'
                }
              >
                {filtered.map((room, i) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <RoomCard room={room} view={view} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
