import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import TrainList from '../components/TrainList'
import SavedBookings from '../components/SavedBookings'
import { BookingService } from '../services/BookingService'
import shared from '../styles/shared.module.css'
import styles from './Home.module.css'

function Home() {
  const [trains, setTrains] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [localBookings, setLocalBookings] = useState([])

  const loadTrains = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      const response = await BookingService.getTrains(query)
      if (!Array.isArray(response)) {
        throw new Error('Некоректна відповідь API')
      }
      setTrains(response)
    } catch (error) {
      console.error('Failed to load trains:', error)
      setTrains([])
      setLoadError(
        'Не вдалося завантажити рейси. Переконайтесь, що backend запущений (npm run dev) і оновіть сторінку.'
      )
      toast.error('Помилка завантаження рейсів з API')
    } finally {
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    setLocalBookings(BookingService.getLocalBookings())
  }, [])

  useEffect(() => {
    loadTrains()
  }, [loadTrains])

  return (
    <main className={shared.container}>
      <h1>Система продажу залізничних квитків</h1>
      <input
        className={styles.search}
        type="search"
        autoComplete="off"
        placeholder="Пошук за містом або номером потяга"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {loading && <p className={shared.empty}>Завантаження...</p>}
      {!loading && loadError && (
        <div className={shared.errorBlock}>
          <p className={shared.error}>{loadError}</p>
          <button type="button" className={shared.btn} onClick={loadTrains}>
            Спробувати знову
          </button>
        </div>
      )}
      {!loading && !loadError && <TrainList trains={trains} />}
      <SavedBookings bookings={localBookings} />
    </main>
  )
}

export default Home
