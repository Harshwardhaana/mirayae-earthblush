import { Link } from 'react-router-dom'

const entries = [
  {
    title: 'Morning glow ritual',
    copy: 'A simple three-step routine to reset skin after a long week.',
  },
  {
    title: 'Gentle exfoliation guide',
    copy: 'How to keep skin smooth while respecting the barrier.',
  },
  {
    title: 'Herbal ritual care',
    copy: 'Why earth-rooted rituals keep skin balanced and calm.',
  },
]

export default function Journal() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Journal</p>
        <h1>Stories and rituals for everyday radiance.</h1>
        <p className="page-lede">
          Explore thoughtful routines, seasonal care tips, and EarthBlush rituals designed for calm,
          balanced skin.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/ritual">
            Explore ritual
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {entries.map((entry) => (
          <article className="info-card" key={entry.title}>
            <span className="card-kicker">Featured</span>
            <h3>{entry.title}</h3>
            <p>{entry.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
