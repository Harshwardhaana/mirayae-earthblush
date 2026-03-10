import { Link } from 'react-router-dom'

const highlights = [
  {
    title: 'Boutique ready',
    copy: 'Minimal, premium packaging that suits curated shelves.',
  },
  {
    title: 'Consistent ritual',
    copy: 'A focused product set that is easy to merchandise.',
  },
  {
    title: 'Mindful positioning',
    copy: 'Ayurvedic-inspired care for customers seeking gentle routines.',
  },
]

export default function Wholesale() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Wholesale</p>
        <h1>Bring Mirayae EarthBlush to your store.</h1>
        <p className="page-lede">
          Partner with us to offer a focused, ritual-first skincare line that resonates with
          customers seeking natural radiance.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Start a wholesale inquiry
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {highlights.map((item) => (
          <article className="info-card" key={item.title}>
            <span className="card-kicker">Wholesale</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
