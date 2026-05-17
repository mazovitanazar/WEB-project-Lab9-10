import TrainCard from './TrainCard'
import shared from '../styles/shared.module.css'

function TrainList({ trains }) {
  if (!trains.length) {
    return <p className={shared.empty}>Немає рейсів за таким запитом.</p>
  }

  return (
    <section className={shared.grid}>
      {trains.map((train) => (
        <TrainCard key={train._id} train={train} />
      ))}
    </section>
  )
}

export default TrainList
