import { api } from './api'
import { localStorageService } from './localStorageService'

export const BookingService = {
  async getTrains(query = '') {
    const response = await api.get('/trains', { params: { query } })
    return response.data
  },

  async getTrainById(trainId) {
    const response = await api.get(`/trains/${trainId}`)
    return response.data
  },

  async getOccupiedSeats(trainId, wagonNumber) {
    const response = await api.get('/bookings/occupied', {
      params: { trainId, wagonNumber },
    })
    return response.data.occupiedSeats
  },

  async getBookings(trainId) {
    const response = await api.get('/bookings', {
      params: trainId ? { trainId } : {},
    })
    return response.data
  },

  async createBooking(payload) {
    const response = await api.post('/bookings', payload)
    const booking = response.data

    localStorageService.addSavedBooking({
      id: booking._id,
      trainId: payload.trainId,
      wagonNumber: payload.wagonNumber,
      seats: payload.seats,
      passengerName: payload.passengerName,
      phone: payload.phone,
      email: payload.email,
    })
    localStorageService.clearDraft()

    return booking
  },

  saveDraft(draft) {
    localStorageService.saveDraft(draft)
  },

  getDraft() {
    return localStorageService.getDraft()
  },

  getLocalBookings() {
    return localStorageService.getSavedBookings()
  },
}
