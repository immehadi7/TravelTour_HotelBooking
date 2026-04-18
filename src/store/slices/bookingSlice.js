import { createSlice } from '@reduxjs/toolkit'

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    checkIn: null,
    checkOut: null,
    adults: 2,
    children: 0,
    roomType: '',
    selectedRoom: null,
    step: 1,
    promoCode: '',
    loyaltyPointsToRedeem: 0,
  },
  reducers: {
    setDates: (state, action) => {
      state.checkIn = action.payload.checkIn
      state.checkOut = action.payload.checkOut
    },
    setGuests: (state, action) => {
      state.adults = action.payload.adults
      state.children = action.payload.children
    },
    setRoomType: (state, action) => { state.roomType = action.payload },
    setSelectedRoom: (state, action) => { state.selectedRoom = action.payload },
    setStep: (state, action) => { state.step = action.payload },
    setPromoCode: (state, action) => { state.promoCode = action.payload },
    setLoyaltyPoints: (state, action) => { state.loyaltyPointsToRedeem = action.payload },
    resetBooking: (state) => {
      state.step = 1
      state.selectedRoom = null
      state.promoCode = ''
      state.loyaltyPointsToRedeem = 0
    },
  },
})

export const {
  setDates, setGuests, setRoomType,
  setSelectedRoom, setStep, setPromoCode,
  setLoyaltyPoints, resetBooking,
} = bookingSlice.actions
export default bookingSlice.reducer
