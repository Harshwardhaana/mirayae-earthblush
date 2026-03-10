import { Link } from 'react-router-dom'

const pillars = [
  {
    title: 'Brand overview',
    copy: 'Mirayae EarthBlush is a face and body pack where earth creates glow, rooted in traditional botanical wisdom.',
  },
  {
    title: 'Product philosophy',
    copy: 'Each jar focuses on balance, purity, and gentle care, making it suitable for regular use.',
  },
  {
    title: 'Gentle exfoliation',
    copy: 'The finely ground texture cleanses effectively while keeping skin softness intact.',
  },
  {
    title: 'Traditional ritual',
    copy: 'Mix, apply, and allow herbal ingredients to work with your skin over time.',
  },
  {
    title: 'Natural glow',
    copy: 'Supports clearer, brighter-looking skin by lifting impurities and dullness from exposure.',
  },
  {
    title: 'For all ages',
    copy: 'Gentle enough for kids and adults, without harsh chemicals.',
  },
]

export default function BrandStory() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Brand story</p>
        <h1>EarthBlush is a ritual of pure, herbal care.</h1>
        <p className="page-lede">
          Mirayae EarthBlush blends time-honoured herbal ingredients to gently cleanse, nourish, and
          restore natural radiance through mindful routines.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/ritual">
            Discover the ritual
          </Link>
          <Link className="button button-secondary" to="/ingredients">
            Ingredients overview
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {pillars.map((pillar) => (
          <article className="info-card" key={pillar.title}>
            <span className="card-kicker">EarthBlush</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
