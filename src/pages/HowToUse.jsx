import { Link } from 'react-router-dom'

const steps = [
  {
    title: 'Prepare',
    copy: 'Add water, rose water, or milk to EarthBlush powder and mix into a smooth paste.',
  },
  {
    title: 'Apply gently',
    copy: 'Massage in circular motions on face and body, focusing on areas with tan or dullness.',
  },
  {
    title: 'Rinse',
    copy: 'Use lukewarm water to remove the pack and pat skin dry for a soft finish.',
  },
  {
    title: 'Repeat',
    copy: 'Use regularly to support clarity, brightness, and balanced skin texture.',
  },
]

export default function HowToUse() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">How to use</p>
        <h1>Simple steps for face and body care.</h1>
        <p className="page-lede">
          EarthBlush is designed to fit into calm, consistent rituals. Mix, apply, and rinse to
          reveal a clean, balanced glow without harsh treatments.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/routine-guide">
            Routine guide
          </Link>
          <Link className="button button-secondary" to="/essentials">
            Explore essentials
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {steps.map((step) => (
          <article className="info-card" key={step.title}>
            <span className="card-kicker">Step</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
