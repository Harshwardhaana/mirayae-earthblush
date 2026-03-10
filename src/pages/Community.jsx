import { Link } from 'react-router-dom'

const pillars = [
  {
    title: 'Ritual sharing',
    copy: 'Learn from routines shared by the Mirayae community.',
  },
  {
    title: 'Skin stories',
    copy: 'Real experiences that highlight gentle, consistent care.',
  },
  {
    title: 'Mindful habits',
    copy: 'Small daily practices that keep skin balanced and calm.',
  },
]

export default function Community() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Community</p>
        <h1>Share rituals, stories, and calm routines.</h1>
        <p className="page-lede">
          Mirayae celebrates shared care. Discover rituals from people who use EarthBlush daily.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Join the community
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {pillars.map((pillar) => (
          <article className="info-card" key={pillar.title}>
            <span className="card-kicker">Community</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
