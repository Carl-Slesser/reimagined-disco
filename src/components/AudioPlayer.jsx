import { useState, useRef, useEffect } from 'react'
import styles from './AudioPlayer.module.css'

export default function AudioPlayer({ track, onNext, onPrevious, hasNext, hasPrevious }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!track) return
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(track.durationSeconds || 0)
    if (audioRef.current) {
      audioRef.current.load()
    }
  }, [track])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const onEnd = () => {
      setIsPlaying(false)
      if (hasNext) onNext?.()
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', onEnd)
    }
  }, [track, hasNext, onNext])

  const togglePlay = () => {
    if (!track) return
    if (isPlaying) {
      audioRef.current?.pause()
    } else {
      audioRef.current?.play()
    }
    setIsPlaying(!isPlaying)
  }

  const seek = (e) => {
    const audio = audioRef.current
    if (!audio) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const t = x * duration
    audio.currentTime = t
    setCurrentTime(t)
  }

  const formatTime = (s) => {
    if (!Number.isFinite(s) || s < 0) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  if (!track) {
    return (
      <div className={styles.bar}>
        <p className={styles.placeholder}>Select a track from the catalog</p>
      </div>
    )
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className={styles.bar}>
      {track.src && (
        <audio ref={audioRef} src={track.src} preload="metadata" />
      )}
      <div className={styles.info}>
        <span className={styles.title}>{track.title}</span>
        <span className={styles.artist}>{track.artist}</span>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.controlBtn}
          onClick={onPrevious}
          disabled={!hasPrevious}
          aria-label="Previous track"
        >
          ⏮
        </button>
        <button
          type="button"
          className={styles.playBtn}
          onClick={togglePlay}
          disabled={!track.src}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button
          type="button"
          className={styles.controlBtn}
          onClick={onNext}
          disabled={!hasNext}
          aria-label="Next track"
        >
          ⏭
        </button>
      </div>
      <div className={styles.progressWrap}>
        <span className={styles.time}>{formatTime(currentTime)}</span>
        <div
          className={styles.progressBar}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          onClick={seek}
        >
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <span className={styles.time}>{formatTime(duration)}</span>
      </div>
    </div>
  )
}
