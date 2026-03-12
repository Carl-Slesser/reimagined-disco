import { useEffect, useRef } from 'react'
import { instagramProfileUrl, postShortcodes } from '../data/instagram'
import styles from './InstagramWidget.module.css'

export default function InstagramWidget() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!postShortcodes?.length || !containerRef.current) return
    if (window.instgrm) {
      window.instgrm.Embeds?.process?.()
      return
    }
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.instagram.com/embed.js'
    script.onload = () => window.instgrm?.Embeds?.process?.()
    document.body.appendChild(script)
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script)
    }
  }, [])

  const shortcodes = Array.isArray(postShortcodes) ? postShortcodes.slice(0, 5) : []

  return (
    <section className={styles.widget}>
      <div className={styles.header}>
        <h2 className={styles.title}>Instagram</h2>
        <a
          href={instagramProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.profileLink}
        >
          @groundedrecords →
        </a>
      </div>
      {shortcodes.length > 0 ? (
        <div ref={containerRef} className={styles.grid}>
          {shortcodes.map((code) => (
            <blockquote
              key={code}
              className="instagram-media"
              data-instgrm-permalink={`https://www.instagram.com/p/${code}/`}
              data-instgrm-version="14"
              style={{ width: '100%', minWidth: 326, maxWidth: 540 }}
            >
              <a href={`https://www.instagram.com/p/${code}/`} target="_blank" rel="noopener noreferrer">
                View post on Instagram
              </a>
            </blockquote>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Add post short codes in <code>src/data/instagram.js</code> to show your latest posts.</p>
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Follow us on Instagram
          </a>
        </div>
      )}
    </section>
  )
}
