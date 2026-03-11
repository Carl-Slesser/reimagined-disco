import { useState } from 'react'
import { shopItems } from '../data/shop'
import styles from './Shop.module.css'

export default function Shop() {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartId: `${item.id}-${Date.now()}` }])
  }

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((i) => i.cartId !== cartId))
  }

  const total = cart.reduce((sum, i) => sum + i.price, 0)

  return (
    <div className={styles.shop}>
      <h1 className={styles.title}>Shop</h1>
      <p className={styles.subtitle}>Sample packs, stems, and merch</p>

      <div className={styles.grid}>
        {shopItems.map((item) => (
          <article key={item.id} className={styles.card}>
            <div className={styles.cardImage}>
              {item.image ? (
                <img src={item.image} alt="" />
              ) : (
                <div className={styles.placeholderImg} />
              )}
            </div>
            <div className={styles.cardBody}>
              <span className={styles.category}>{item.category}</span>
              <h2 className={styles.cardTitle}>{item.name}</h2>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.price}>${item.price.toFixed(2)}</span>
                <button
                  type="button"
                  className={styles.addBtn}
                  onClick={() => addToCart(item)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {cart.length > 0 && (
        <aside className={styles.cart}>
          <h2 className={styles.cartTitle}>Cart ({cart.length})</h2>
          <ul className={styles.cartList}>
            {cart.map((item) => (
              <li key={item.cartId} className={styles.cartItem}>
                <span className={styles.cartName}>{item.name}</span>
                <span className={styles.cartPrice}>${item.price.toFixed(2)}</span>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => removeFromCart(item.cartId)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <p className={styles.cartTotal}>
            Total: <strong>${total.toFixed(2)}</strong>
          </p>
          <button type="button" className={styles.checkoutBtn}>
            Checkout (demo)
          </button>
        </aside>
      )}
    </div>
  )
}
