import { useState } from 'react'
import { catalogTracks } from '../data/catalog'
import AudioPlayer from '../components/AudioPlayer'
import styles from './Catalog.module.css'

export default function Catalog() {
  const [currentIndex, setCurrentIndex] = useState(null)
  const currentTrack = currentIndex !== null ? catalogTracks[currentIndex] : null
  const hasNext = currentIndex !== null && currentIndex < catalogTracks.length - 1
  const hasPrevious = currentIndex !== null && currentIndex > 0

  const playTrack = (index) => setCurrentIndex(index)

  const goNext = () => {
    if (hasNext) setCurrentIndex(currentIndex + 1)
  }

  const goPrevious = () => {
    if (hasPrevious) setCurrentIndex(currentIndex - 1)
  }

  return (
    <div className={styles.catalog}>
      <h1 className={styles.title}>Back catalog</h1>
      <p className={styles.subtitle}>Click a track to play</p>
      <ul className={styles.trackList}>
        {catalogTracks.map((track, index) => (
          <li key={track.id} className={styles.trackItem}>
            <button
              type="button"
              className={`${styles.trackButton} ${currentIndex === index ? styles.trackActive : ''}`}
              onClick={() => playTrack(index)}
            >
              <span className={styles.trackNum}>
                {currentIndex === index ? '▶' : index + 1}
              </span>
              <div className={styles.trackInfo}>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackMeta}>
                  {track.artist} · {track.year} · {track.duration}
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.playerSpacer} />
      <AudioPlayer
        track={currentTrack}
        onNext={goNext}
        onPrevious={goPrevious}
        hasNext={hasNext}
        hasPrevious={hasPrevious}
      />
    </div>
  )
}
