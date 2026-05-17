import styles from './SeatMap.module.css'

function SeatMap({ seatsCount, selectedSeats, occupiedSeats, onToggleSeat }) {
  const seats = Array.from({ length: seatsCount }, (_, index) => index + 1)

  return (
    <div className={styles.wrapper}>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchFree}`} aria-hidden />
          Вільні
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchSelected}`} aria-hidden />
          Обрані
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchOccupied}`} aria-hidden />
          Заброньовані
        </span>
      </div>

      <div className={styles.map} role="group" aria-label="Схема місць у вагоні">
        {seats.map((seat) => {
          const isOccupied = occupiedSeats.includes(seat)
          const isSelected = selectedSeats.includes(seat)
          const stateLabel = isOccupied ? 'зайняте' : isSelected ? 'обране' : 'вільне'

          let stateClass = styles.free
          if (isOccupied) stateClass = styles.occupied
          else if (isSelected) stateClass = styles.selected

          return (
            <button
              type="button"
              key={seat}
              className={`${styles.seat} ${stateClass}`}
              disabled={isOccupied}
              aria-label={`Місце ${seat}, ${stateLabel}`}
              aria-pressed={isOccupied ? undefined : isSelected}
              onClick={() => onToggleSeat(seat)}
            >
              {seat}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default SeatMap
