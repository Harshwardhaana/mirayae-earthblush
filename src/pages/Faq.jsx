import { Link } from 'react-router-dom'

const faqs = [
  {
    question: 'Is EarthBlush suitable for sensitive skin?',
    answer:
      'Yes. The finely ground herbal blend is designed for gentle exfoliation without disrupting the skin barrier.',
  },
  {
    question: 'Can kids use the EarthBlush pack?',
    answer:
      'The formulation is gentle and suitable for all ages, including kids, when used with care.',
  },
  {
    question: 'How often can I use it?',
    answer:
      'EarthBlush is safe for regular use. Build a cadence that feels right for your skin.',
  },
  {
    question: 'Does it work for face and body?',
    answer:
      'Yes. It is crafted as a face and body pack, supporting clarity and glow across both.',
  },
]

export default function Faq() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">FAQs</p>
        <h1>Answers to common EarthBlush questions.</h1>
        <p className="page-lede">
          Still have questions? Reach out and we&apos;ll help you build the right ritual.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Contact us
          </Link>
          <Link className="button button-secondary" to="/ingredients">
            Ingredients overview
          </Link>
        </div>
      </header>

      <section className="faq-list">
        {faqs.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>
    </div>
  )
}
