import { Link } from 'react-router-dom'

const ritualSteps = [
  {
    title: 'Mix',
    copy: 'Combine the EarthBlush powder with water, rose water, or milk to create a smooth paste.',
  },
  {
    title: 'Apply',
    copy: 'Massage gently over face and body to lift impurities while respecting the skin barrier.',
  },
  {
    title: 'Glow',
    copy: 'Rinse thoroughly to reveal soft, clean skin with a calm, natural radiance.',
  },
]

const ritualBenefits = [
  {
    title: 'Gentle exfoliation',
    copy: 'Finely ground texture removes dullness without harsh abrasion.',
  },
  {
    title: 'Herbal balance',
    copy: 'Ayurvedic-inspired botanicals support clarity, softness, and comfort.',
  },
  {
    title: 'All-ages ritual',
    copy: 'Safe for kids and adults with regular, mindful use.',
  },
]

export default function Ritual() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Traditional ritual</p>
        <h1>Mix. Apply. Glow.</h1>
        <p className="page-lede">
          EarthBlush is more than skincare. It is a gentle, Ayurvedic-inspired ritual that cleanses
          and restores natural radiance through mindful, herbal care.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/essentials">
            Shop the pack
          </Link>
          <Link className="button button-secondary" to="/how-to-use">
            Step-by-step guide
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {ritualSteps.map((step) => (
          <article className="info-card" key={step.title}>
            <span className="card-kicker">Ritual step</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </section>

      <section className="page-grid">
        {ritualBenefits.map((benefit) => (
          <article className="info-card" key={benefit.title}>
            <span className="card-kicker">Why it works</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.copy}</p>
          </article>
        ))}
      </section>

      <section className="page-banner">
        <div>
          <p className="eyebrow">Daily ritual</p>
          <h2>Gentle enough for regular use, powerful enough to reveal glow.</h2>
        </div>
        <Link className="button button-primary" to="/essentials">
          Explore essentials
        </Link>
      </section>
    </div>
  )
}
