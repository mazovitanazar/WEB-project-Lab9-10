import { useMemo, useState } from 'react'
import shared from '../styles/shared.module.css'
import styles from './BookingForm.module.css'

const initialForm = {
  passengerName: '',
  phone: '',
  email: '',
}

function BookingForm({ selectedSeats, onSubmit, disabled }) {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const selectedSeatsLabel = useMemo(
    () => [...selectedSeats].sort((a, b) => a - b).join(', '),
    [selectedSeats]
  )

  const validate = () => {
    const nextErrors = {}

    if (!formData.passengerName.trim()) {
      nextErrors.passengerName = "Введіть ім'я"
    }
    if (!/^\+?[0-9\-() ]{9,}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Введіть коректний телефон'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Введіть коректний email'
    }
    if (selectedSeats.length === 0) {
      nextErrors.seats = 'Оберіть хоча б одне місце'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) {
      return
    }

    await onSubmit(formData)
    setFormData(initialForm)
  }

  return (
    <form className={`${styles.form} ${shared.card}`} onSubmit={handleSubmit}>
      <h3>Оформлення бронювання</h3>
      <p>Обрані місця: {selectedSeatsLabel || '—'}</p>

      <label className={styles.label} htmlFor="booking-name">
        Ім&apos;я
        <input
          id="booking-name"
          className={styles.field}
          autoComplete="name"
          value={formData.passengerName}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, passengerName: event.target.value }))
          }
        />
      </label>
      {errors.passengerName && <small className={styles.error}>{errors.passengerName}</small>}

      <label className={styles.label} htmlFor="booking-phone">
        Телефон
        <input
          id="booking-phone"
          className={styles.field}
          type="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, phone: event.target.value }))
          }
        />
      </label>
      {errors.phone && <small className={styles.error}>{errors.phone}</small>}

      <label className={styles.label} htmlFor="booking-email">
        Email
        <input
          id="booking-email"
          className={styles.field}
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, email: event.target.value }))
          }
        />
      </label>
      {errors.email && <small className={styles.error}>{errors.email}</small>}
      {errors.seats && <small className={styles.error}>{errors.seats}</small>}

      <button className={shared.btn} type="submit" disabled={disabled}>
        Підтвердити бронювання
      </button>
    </form>
  )
}

export default BookingForm
