import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>We are here to help with your EarthBlush ritual.</h1>
        <p className="page-lede">
          Reach out for order help, routine guidance, or product questions. We respond within 1 to 2
          business days.
        </p>
        <div className="page-actions">
          <a className="button button-primary" href="mailto:hello@mirayae.com">
            Email support
          </a>
          <Link className="button button-secondary" to="/faqs">
            Visit FAQs
          </Link>
        </div>
      </header>

      <section className="page-grid">
        <article className="info-card">
          <span className="card-kicker">Support</span>
          <h3>hello@mirayae.com</h3>
          <p>Write to us for order updates, ingredient questions, and ritual guidance.</p>
        </article>
        <article className="info-card">
          <span className="card-kicker">Hours</span>
          <h3>Monday to Saturday</h3>
          <p>We reply between 10 AM and 6 PM, local time.</p>
        </article>
        <article className="info-card">
          <span className="card-kicker">Community</span>
          <h3>Ritual tips</h3>
          <p>Explore journal updates for seasonal skin rituals and routine ideas.</p>
        </article>
      </section>
    </div>
  )
}
