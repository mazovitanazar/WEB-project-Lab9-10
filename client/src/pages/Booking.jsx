import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import WagonSelector from '../components/WagonSelector'
import SeatMap from '../components/SeatMap'
import BookingForm from '../components/BookingForm'
import { BookingService } from '../services/BookingService'
import { useBookingContext } from '../context/BookingContext'
import shared from '../styles/shared.module.css'

function Booking() {
  const { trainId } = useParams()
  const {
    selectedTrain,
    setSelectedTrain,
    selectedWagonNumber,
    setSelectedWagonNumber,
    selectedSeats,
    setSelectedSeats,
    resetBookingFlow,
  } = useBookingContext()

  const [occupiedSeats, setOccupiedSeats] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    return () => {
      resetBookingFlow()
    }
  }, [resetBookingFlow])

  useEffect(() => {
    const draft = BookingService.getDraft()
    if (draft?.trainId === trainId) {
      if (draft.selectedWagonNumber) {
        setSelectedWagonNumber(draft.selectedWagonNumber)
      }
      if (draft.selectedSeats?.length) {
        setSelectedSeats(draft.selectedSeats)
      }
    }
  }, [trainId, setSelectedWagonNumber, setSelectedSeats])

  useEffect(() => {
    const loadTrain = async () => {
      setLoadError('')
      try {
        const train = await BookingService.getTrainById(trainId)
        setSelectedTrain(train)
        setSelectedWagonNumber((prev) => prev ?? train.wagons[0]?.number ?? null)
      } catch {
        setLoadError('Не вдалося завантажити рейс. Перевірте MongoDB та .env')
        toast.error('Рейс не знайдено або сервер недоступний')
      }
    }

    loadTrain()
  }, [trainId, setSelectedTrain, setSelectedWagonNumber])

  useEffect(() => {
    if (!selectedWagonNumber) {
      return
    }

    const loadOccupied = async () => {
      try {
        const seats = await BookingService.getOccupiedSeats(trainId, selectedWagonNumber)
        setOccupiedSeats(seats)
        setSelectedSeats((prev) => prev.filter((seat) => !seats.includes(seat)))
      } catch {
        toast.error('Не вдалося завантажити зайняті місця')
      }
    }

    loadOccupied()
  }, [trainId, selectedWagonNumber, setSelectedSeats])

  useEffect(() => {
    if (!trainId || !selectedWagonNumber) {
      return
    }

    BookingService.saveDraft({
      trainId,
      selectedWagonNumber,
      selectedSeats,
    })
  }, [trainId, selectedWagonNumber, selectedSeats])

  const selectedWagon = useMemo(
    () =>
      selectedTrain?.wagons.find((wagon) => wagon.number === selectedWagonNumber) ?? null,
    [selectedTrain, selectedWagonNumber]
  )

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((item) => item !== seat) : [...prev, seat]
    )
  }

  const handleSubmit = async (formData) => {
    setIsSubmitting(true)
    try {
      await BookingService.createBooking({
        trainId,
        wagonNumber: selectedWagonNumber,
        seats: selectedSeats,
        ...formData,
      })
      toast.success('Бронювання успішно створено')
      const seats = await BookingService.getOccupiedSeats(trainId, selectedWagonNumber)
      setOccupiedSeats(seats)
      setSelectedSeats([])
    } catch (error) {
      const message =
        error?.response?.data?.message ?? 'Не вдалося створити бронювання'
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loadError) {
    return (
      <main className={shared.container}>
        <p className={shared.error}>{loadError}</p>
        <Link to="/" className={shared.backLink}>
          ← До списку рейсів
        </Link>
      </main>
    )
  }

  if (!selectedTrain) {
    return <main className={shared.container}>Завантаження рейсу...</main>
  }

  return (
    <main className={shared.container}>
      <Link to="/" className={shared.backLink}>
        ← До списку рейсів
      </Link>
      <h1>
        Бронювання: {selectedTrain.trainNumber} ({selectedTrain.fromCity} →{' '}
        {selectedTrain.toCity})
      </h1>

      <WagonSelector
        wagons={selectedTrain.wagons}
        selectedWagonNumber={selectedWagonNumber}
        onSelect={(wagonNumber) => {
          setSelectedWagonNumber(wagonNumber)
          setSelectedSeats([])
        }}
      />

      {selectedWagon && (
        <SeatMap
          seatsCount={selectedWagon.seatsCount}
          selectedSeats={selectedSeats}
          occupiedSeats={occupiedSeats}
          onToggleSeat={toggleSeat}
        />
      )}

      <BookingForm
        selectedSeats={selectedSeats}
        onSubmit={handleSubmit}
        disabled={isSubmitting}
      />
    </main>
  )
}

export default Booking
