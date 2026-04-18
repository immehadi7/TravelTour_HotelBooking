import { format, differenceInDays } from 'date-fns'

export const formatCurrency = (amount, currency = 'USD') => {
  const symbols = { USD: '$', BDT: '৳', EUR: '€', GBP: '£' }
  const sym = symbols[currency] || '$'
  return `${sym}${amount.toLocaleString()}`
}

export const formatDate = (date, fmt = 'MMM dd, yyyy') => {
  if (!date) return ''
  return format(new Date(date), fmt)
}

export const calcNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0
  return Math.max(0, differenceInDays(new Date(checkOut), new Date(checkIn)))
}

export const calcPriceBreakdown = (room, nights, promoDiscount = 0) => {
  const price = room.discountPrice || room.pricePerNight
  const basePrice = price * nights
  const serviceCharge = basePrice * 0.1
  const taxAmount = basePrice * 0.12
  const cleaningFee = 25
  const discountAmount = promoDiscount
  const totalPrice = basePrice + serviceCharge + taxAmount + cleaningFee - discountAmount

  return {
    basePrice,
    serviceCharge,
    taxAmount,
    cleaningFee,
    discountAmount,
    totalPrice,
    pricePerNight: price,
    nights,
  }
}

export const generateBookingRef = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let ref = ''
  for (let i = 0; i < 4; i++) ref += chars.charAt(Math.floor(Math.random() * chars.length))
  return `HTL-${format(new Date(), 'yyyyMMdd')}-${ref}`
}

export const getRoomTypeLabel = (type) => {
  const labels = {
    basic: 'Classic',
    luxury: 'Luxury',
    vip_lounge: 'VIP Lounge',
    suite: 'Suite',
    deluxe: 'Deluxe',
    villa: 'Villa',
  }
  return labels[type] || type
}

export const getStarArray = (rating) => {
  return Array.from({ length: 5 }, (_, i) => {
    if (i < Math.floor(rating)) return 'full'
    if (i < rating) return 'half'
    return 'empty'
  })
}
