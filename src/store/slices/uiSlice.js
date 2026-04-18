import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: false,
    loginModalOpen: false,
    registerModalOpen: false,
    chatOpen: false,
    currency: 'USD',
    language: 'en',
    mobileMenuOpen: false,
    unreadMessages: 0,
  },
  reducers: {
    toggleDarkMode: (state) => { state.darkMode = !state.darkMode },
    setDarkMode: (state, action) => { state.darkMode = action.payload },
    openLoginModal: (state) => { state.loginModalOpen = true; state.registerModalOpen = false },
    closeLoginModal: (state) => { state.loginModalOpen = false },
    openRegisterModal: (state) => { state.registerModalOpen = true; state.loginModalOpen = false },
    closeRegisterModal: (state) => { state.registerModalOpen = false },
    toggleChat: (state) => { state.chatOpen = !state.chatOpen },
    closeChat: (state) => { state.chatOpen = false },
    setCurrency: (state, action) => { state.currency = action.payload },
    setLanguage: (state, action) => { state.language = action.payload },
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false },
    setUnreadMessages: (state, action) => { state.unreadMessages = action.payload },
  },
})

export const {
  toggleDarkMode, setDarkMode,
  openLoginModal, closeLoginModal,
  openRegisterModal, closeRegisterModal,
  toggleChat, closeChat,
  setCurrency, setLanguage,
  toggleMobileMenu, closeMobileMenu,
  setUnreadMessages,
} = uiSlice.actions
export default uiSlice.reducer
