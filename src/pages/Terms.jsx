import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Terms</p>
        <h1>Simple terms for a mindful experience.</h1>
        <p className="page-lede">
          These terms outline how we provide EarthBlush products and support. Questions are always
          welcome.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Ask a question
          </Link>
        </div>
      </header>

      <section className="info-list">
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Orders are confirmed after payment and email confirmation.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>Products are for external use. Patch test if you have sensitivities.</p>
        </div>
        <div className="info-list-item">
          <span className="info-dot" />
          <p>For help, contact our support team through the contact page.</p>
        </div>
      </section>
    </div>
  )
}
