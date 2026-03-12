import { Link } from 'react-router-dom'
import InstagramWidget from '../components/InstagramWidget'
import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <img src="/logo.png" alt="Grounded Records" className={styles.heroLogo} />
        <h1 className={styles.heroTitle}>
          Grounded <span className={styles.accent}>Records</span>
        </h1>
        <p className={styles.heroSub}>
          Beats, stems, and sound design from the studio.
        </p>
        <div className={styles.heroCta}>
          <Link to="/catalog" className={styles.ctaPrimary}>
            Listen to catalog
          </Link>
          <Link to="/shop" className={styles.ctaSecondary}>
            Visit shop
          </Link>
        </div>
      </section>
      <section className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>▶</span>
          <h3>Back catalog</h3>
          <p>Stream full tracks and demos.</p>
          <Link to="/catalog">Explore catalog →</Link>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🛒</span>
          <h3>Shop</h3>
          <p>Sample packs, stems, and merch.</p>
          <Link to="/shop">Go to shop →</Link>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>✦</span>
          <h3>About us</h3>
          <p>Meet the founders, Carl Slesser and Simon Firmin.</p>
          <Link to="/about">Meet the team →</Link>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>▶</span>
          <h3>Videos</h3>
          <p>Watch the latest on our YouTube channel.</p>
          <Link to="/videos">Watch on YouTube →</Link>
        </div>
      </section>
      <InstagramWidget />
    </div>
  )
}
