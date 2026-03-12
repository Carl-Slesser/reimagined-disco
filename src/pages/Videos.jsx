import {
  youtubeChannelUrl,
  uploadsPlaylistId,
  videoIds,
} from '../data/youtube'
import styles from './Videos.module.css'

export default function Videos() {
  const hasPlaylist = Boolean(uploadsPlaylistId)
  const hasVideos = Array.isArray(videoIds) && videoIds.length > 0

  return (
    <div className={styles.videos}>
      <section className={styles.header}>
        <h1 className={styles.title}>Videos</h1>
        <p className={styles.subtitle}>
          Watch the latest from Grounded Records on YouTube.
        </p>
        <a
          href={youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.channelLink}
        >
          Open YouTube channel →
        </a>
      </section>

      {hasPlaylist && (
        <section className={styles.playlistSection}>
          <h2 className={styles.sectionTitle}>Channel uploads</h2>
          <div className={styles.playlistWrap}>
            <iframe
              title="Grounded Records – channel uploads"
              className={styles.playlistIframe}
              src={`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylistId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {hasVideos && (
        <section className={styles.gridSection}>
          <h2 className={styles.sectionTitle}>Featured</h2>
          <div className={styles.grid}>
            {videoIds.map((id) => (
              <div key={id} className={styles.videoCard}>
                <iframe
                  title={`YouTube video ${id}`}
                  className={styles.videoIframe}
                  src={`https://www.youtube.com/embed/${id}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {!hasPlaylist && !hasVideos && (
        <section className={styles.empty}>
          <p>
            Add video IDs or your channel’s uploads playlist in{' '}
            <code>src/data/youtube.js</code> to show videos here.
          </p>
          <a
            href={youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelLinkSecondary}
          >
            Watch on YouTube
          </a>
        </section>
      )}
    </div>
  )
}
