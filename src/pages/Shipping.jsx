import { Link } from 'react-router-dom'

export default function Shipping() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Shipping</p>
        <h1>Delivery details for EarthBlush orders.</h1>
        <p className="page-lede">
          We keep shipping simple and transparent. Reach out if you need help with a specific
          delivery request.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Shipping help
          </Link>
        </div>
      </header>

      <section className="info-list">
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Orders are processed within 1 to 2 business days.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Tracking details are shared by email once your order ships.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Contact us for delivery updates or address changes.</p>
        </div>
      </section>
    </div>
  )
}
