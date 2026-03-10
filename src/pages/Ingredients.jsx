import { Link } from 'react-router-dom'

const attributes = [
  'Pure and herbal ingredients inspired by Ayurvedic traditions.',
  'Finely ground texture for gentle exfoliation.',
  'Suitable for face and body with regular use.',
  'Supports a clearer, brighter-looking complexion.',
  'Safe for kids and adults without harsh chemicals.',
]

export default function Ingredients() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Ingredients</p>
        <h1>Ayurvedic-inspired herbal care for balanced skin.</h1>
        <p className="page-lede">
          EarthBlush is crafted with pure, herbal ingredients known in traditional routines for
          cleansing and restoring the skin&apos;s natural radiance.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/ritual">
            See the ritual
          </Link>
          <Link className="button button-secondary" to="/faqs">
            Common questions
          </Link>
        </div>
      </header>

      <section className="info-list">
        {attributes.map((item) => (
          <div className="info-list-item" key={item}>
            <span className="info-dot" />
            <p>{item}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
