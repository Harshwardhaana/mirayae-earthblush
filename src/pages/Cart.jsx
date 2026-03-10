import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getProductImage } from '../data/productImages.js'
import { formatInr } from '../lib/currency.js'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()
  const navigate = useNavigate()

  const hasItems = items.length > 0

  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Cart</p>
        <h1>Your ritual basket.</h1>
        <p className="page-lede">
          Review your EarthBlush essentials and proceed to secure UPI checkout.
        </p>
      </header>

      {!hasItems && (
        <section className="empty-state">
          <p>Your cart is empty.</p>
          <Link className="button button-primary" to="/shop">
            Start shopping
          </Link>
        </section>
      )}

      {hasItems && (
        <section className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.productId}>
                <div className="cart-image">
                  <img src={getProductImage(item.imageKey)} alt={`${item.name} illustration`} />
                </div>
                <div className="cart-meta">
                  <div>
                    <h3>{item.name}</h3>
                    <p className="cart-size">{item.size}</p>
                  </div>
                  <div className="cart-actions">
                    <div className="quantity-control">
                      <button
                        className="button button-ghost"
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="button button-ghost"
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="text-button"
                      type="button"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-price">{formatInr(item.price * item.quantity)}</div>
              </article>
            ))}
          </div>

          <aside className="cart-summary info-card">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatInr(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>Calculated at checkout</strong>
            </div>
            <button className="button button-primary" type="button" onClick={() => navigate('/checkout')}>
              Proceed to checkout
            </button>
            <Link className="button button-secondary" to="/shop">
              Continue shopping
            </Link>
          </aside>
        </section>
      )}
    </div>
  )
}
