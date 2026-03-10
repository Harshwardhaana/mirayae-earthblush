import { Link } from 'react-router-dom'

const routines = [
  {
    title: 'Face ritual',
    steps: [
      'Mix EarthBlush into a smooth paste.',
      'Apply a thin, even layer to clean skin.',
      'Massage gently and rinse with lukewarm water.',
    ],
  },
  {
    title: 'Body ritual',
    steps: [
      'Apply to areas with tan or dullness.',
      'Use gentle circular motions for exfoliation.',
      'Rinse thoroughly and moisturize after.',
    ],
  },
]

export default function RoutineGuide() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Routine guide</p>
        <h1>Build a calming ritual for face and body.</h1>
        <p className="page-lede">
          EarthBlush fits into simple, repeatable routines designed to keep skin clear, soft, and
          naturally radiant.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/essentials">
            Shop essentials
          </Link>
          <Link className="button button-secondary" to="/how-to-use">
            How to use
          </Link>
        </div>
      </header>

      <section className="page-grid">
        {routines.map((routine) => (
          <article className="info-card" key={routine.title}>
            <span className="card-kicker">Routine</span>
            <h3>{routine.title}</h3>
            <ul className="info-list-compact">
              {routine.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  )
}
