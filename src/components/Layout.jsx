import { Link, useLocation } from 'react-router-dom'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          Grounded Records
        </Link>
        <nav className={styles.nav}>
          <Link
            to="/"
            className={location.pathname === '/' ? styles.navActive : ''}
          >
            Home
          </Link>
          <Link
            to="/catalog"
            className={location.pathname === '/catalog' ? styles.navActive : ''}
          >
            Catalog
          </Link>
          <Link
            to="/shop"
            className={location.pathname === '/shop' ? styles.navActive : ''}
          >
            Shop
          </Link>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span className={styles.footerText}>© Grounded Records</span>
      </footer>
    </div>
  )
}
