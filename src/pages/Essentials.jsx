import { Link } from 'react-router-dom'
import serumBottle from '../assets/serum-bottle.svg'
import creamJar from '../assets/cream-jar.svg'
import bodyMist from '../assets/body-mist.svg'

const products = [
  {
    name: 'EarthBlush Face Pack',
    detail: 'Finely milled herbal blend for soft exfoliation and glow.',
    size: '100 g',
    image: bodyMist,
  },
  {
    name: 'EarthBlush Body Pack',
    detail: 'Gentle cleansing for tan reduction and balanced radiance.',
    size: '200 g',
    image: serumBottle,
  },
  {
    name: 'EarthBlush Ritual Set',
    detail: 'Face + body packs designed for the full weekly ritual.',
    size: 'Bundle',
    image: creamJar,
  },
]

const highlights = [
  {
    title: 'Pure herbal blend',
    copy: 'Inspired by traditional Ayurvedic practices for skin clarity and softness.',
  },
  {
    title: 'Gentle exfoliation',
    copy: 'Fine texture cleanses without disrupting the skin barrier.',
  },
  {
    title: 'All ages, all skin',
    copy: 'Mindful care that stays gentle enough for daily use.',
  },
]

export default function Essentials() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Essentials</p>
        <h1>EarthBlush face and body packs for everyday radiance.</h1>
        <p className="page-lede">
          Each pack is crafted with pure, herbal ingredients to cleanse gently, restore softness,
          and support a clear, natural glow.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/contact">
            Order assistance
          </Link>
          <Link className="button button-secondary" to="/routine-guide">
            Build a routine
          </Link>
        </div>
      </header>

      <section className="product-grid">
        {products.map((product) => (
          <Link className="product-card is-clickable" to="/contact" key={product.name}>
            <div className="product-visual">
              <img src={product.image} alt={`${product.name} illustration`} />
            </div>
            <div className="product-meta">
              <span className="card-kicker">Ayurvedic blend</span>
              <div className="product-header">
                <h3>{product.name}</h3>
                <strong>{product.size}</strong>
              </div>
              <p>{product.detail}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="page-grid">
        {highlights.map((item) => (
          <article className="info-card" key={item.title}>
            <span className="card-kicker">Key attribute</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
