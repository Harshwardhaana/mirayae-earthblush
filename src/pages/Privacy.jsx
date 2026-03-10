import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Privacy</p>
        <h1>Your privacy matters.</h1>
        <p className="page-lede">
          We keep your details safe and only use them to support your EarthBlush experience.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Contact support
          </Link>
        </div>
      </header>

      <section className="info-list">
        <div className="info-list-item">
          <span className="info-dot" />
          <p>We collect only what is needed to fulfill orders and respond to requests.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Your data is never sold or shared outside essential service partners.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Reach out if you want access, correction, or removal of your data.</p>
        </div>
      </section>
    </div>
  )
}
