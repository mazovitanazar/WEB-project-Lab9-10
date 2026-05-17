import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const BookingContext = createContext(null)

export const BookingProvider = ({ children }) => {
  const [selectedTrain, setSelectedTrain] = useState(null)
  const [selectedWagonNumber, setSelectedWagonNumber] = useState(null)
  const [selectedSeats, setSelectedSeats] = useState([])

  const resetSelection = useCallback(() => {
    setSelectedSeats([])
  }, [])

  const resetBookingFlow = useCallback(() => {
    setSelectedTrain(null)
    setSelectedWagonNumber(null)
    setSelectedSeats([])
  }, [])

  const value = useMemo(
    () => ({
      selectedTrain,
      setSelectedTrain,
      selectedWagonNumber,
      setSelectedWagonNumber,
      selectedSeats,
      setSelectedSeats,
      resetSelection,
      resetBookingFlow,
    }),
    [
      selectedTrain,
      selectedWagonNumber,
      selectedSeats,
      resetSelection,
      resetBookingFlow,
    ]
  )

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}

export const useBookingContext = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBookingContext must be used inside BookingProvider')
  }
  return context
}
