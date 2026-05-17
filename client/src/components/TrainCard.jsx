import { Link } from 'react-router-dom'
import shared from '../styles/shared.module.css'
import styles from './TrainCard.module.css'

const formatDate = (dateIso) =>
  new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateIso))

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const leftMinutes = minutes % 60
  return `${hours} год ${leftMinutes} хв`
}

function TrainCard({ train }) {
  const trainId = train._id ?? train.id
  const canBook = Boolean(trainId)

  return (
    <article className={shared.card}>
      <div className={styles.header}>
        <h3>Потяг {train.trainNumber}</h3>
        <span className={styles.badge}>{train.wagons.length} ваг.</span>
      </div>
      <p className={styles.route}>
        {train.fromCity} → {train.toCity}
      </p>
      <p>Відправлення: {formatDate(train.departureAt)}</p>
      <p>Тривалість: {formatDuration(train.durationMinutes)}</p>
      {canBook && (
        <Link className={shared.btn} to={`/booking/${trainId}`}>
          Бронювати
        </Link>
      )}
    </article>
  )
}

export default TrainCard
