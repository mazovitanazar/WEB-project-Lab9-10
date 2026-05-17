import shared from '../styles/shared.module.css'
import styles from './SavedBookings.module.css'

function SavedBookings({ bookings }) {
  if (!bookings.length) {
    return null
  }

  return (
    <section className={`${styles.section} ${shared.card}`}>
      <h2>Останні бронювання (localStorage)</h2>
      <ul className={styles.list}>
        {bookings.map((item) => (
          <li
            key={item.id ?? `${item.savedAt}-${item.wagonNumber}`}
            className={styles.item}
          >
            Вагон #{item.wagonNumber}, місця: {item.seats?.join(', ')} — {item.passengerName}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default SavedBookings
