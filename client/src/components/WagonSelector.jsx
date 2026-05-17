import styles from './WagonSelector.module.css'

function WagonSelector({ wagons, selectedWagonNumber, onSelect }) {
  return (
    <div className={styles.selector} role="tablist" aria-label="Вибір вагона">
      {wagons.map((wagon) => {
        const selected = selectedWagonNumber === wagon.number
        return (
          <button
            key={wagon.number}
            type="button"
            role="tab"
            aria-selected={selected}
            id={`wagon-tab-${wagon.number}`}
            className={`${styles.wagon} ${selected ? styles.active : ''}`}
            onClick={() => onSelect(wagon.number)}
          >
            Вагон #{wagon.number}
          </button>
        )
      })}
    </div>
  )
}

export default WagonSelector
