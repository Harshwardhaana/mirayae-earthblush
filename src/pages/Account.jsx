import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { apiRequest } from '../lib/api.js'
import { formatInr } from '../lib/currency.js'

export default function Account() {
  const { user, token, logout, loading } = useAuth()
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (!token) {
      return
    }
    setStatus('loading')
    apiRequest('/api/orders/me', { token })
      .then((data) => {
        setOrders(data.orders || [])
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [token])

  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Account</p>
        <h1>Your EarthBlush profile.</h1>
        <p className="page-lede">
          Review orders and manage your ritual essentials in one place.
        </p>
      </header>

      {loading && <p className="inline-note">Loading...</p>}

      {!loading && !user && (
        <section className="auth-panel info-card">
          <h3>Sign in to continue</h3>
          <p>Access order history and faster checkouts.</p>
          <div className="page-actions">
            <Link className="button button-primary" to="/login">
              Sign in
            </Link>
            <Link className="button button-secondary" to="/register">
              Create account
            </Link>
          </div>
        </section>
      )}

      {!loading && user && (
        <section className="account-panel">
          <div className="account-header info-card">
            <div>
              <h3>Hello, {user.name}</h3>
              <p className="muted">{user.email}</p>
            </div>
            <button className="button button-secondary" type="button" onClick={logout}>
              Sign out
            </button>
          </div>

          <div className="orders-panel">
            <h3>Recent orders</h3>
            {status === 'loading' && <p className="inline-note">Loading orders...</p>}
            {status === 'error' && <p className="inline-note error">Unable to load orders.</p>}
            {status === 'ready' && orders.length === 0 && (
              <p className="inline-note">No orders yet. Start your ritual today.</p>
            )}
            {orders.map((order) => (
              <article className="info-card order-card" key={order._id}>
                <div>
                  <p className="card-kicker">Order {order._id?.toString().slice(-6)}</p>
                  <h4>{formatInr(order.total)}</h4>
                  <p className="muted">Status: {order.status}</p>
                </div>
                <div className="order-meta">
                  <span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
                  <Link className="text-button" to="/contact">
                    Need help?
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
