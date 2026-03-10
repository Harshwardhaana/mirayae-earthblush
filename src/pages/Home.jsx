import { Link } from 'react-router-dom'
import heroStillLife from '../assets/hero-still-life.svg'
import serumBottle from '../assets/serum-bottle.svg'
import creamJar from '../assets/cream-jar.svg'
import bodyMist from '../assets/body-mist.svg'

const stats = [
  { value: 'Herbal', label: 'cleanse + glow in one ritual' },
  { value: 'Botanical', label: 'time-honoured botanical wisdom' },
  { value: 'All ages', label: 'gentle enough for regular use' },
]

const rituals = [
  {
    title: 'Mix',
    copy: 'Blend the EarthBlush powder with water, rose water, or milk to create a smooth, earthy paste.',
    accent: 'sage',
    image: bodyMist,
    alt: 'Illustrated ritual mix bottle',
  },
  {
    title: 'Apply',
    copy: 'Massage gently onto face and body to lift impurities without stressing the skin barrier.',
    accent: 'sand',
    image: serumBottle,
    alt: 'Illustrated ritual applicator bottle',
  },
  {
    title: 'Glow',
    copy: 'Rinse to reveal fresh, clear, and naturally radiant skin that feels soft and balanced.',
    accent: 'terracotta',
    image: creamJar,
    alt: 'Illustrated ritual cream jar',
  },
]

const products = [
  {
    name: 'EarthBlush Face Pack',
    detail: 'Finely milled herbal blend for soft exfoliation',
    price: '100 g',
    image: bodyMist,
    alt: 'EarthBlush face pack illustration',
  },
  {
    name: 'EarthBlush Body Pack',
    detail: 'Gentle cleansing for tan reduction and glow',
    price: '200 g',
    image: serumBottle,
    alt: 'EarthBlush body pack illustration',
  },
  {
    name: 'EarthBlush Ritual Set',
    detail: 'Face + body packs in one mindful ritual',
    price: 'Bundle',
    image: creamJar,
    alt: 'EarthBlush ritual set illustration',
  },
]

const principles = [
  {
    title: 'Pure herbal ingredients',
    copy: 'Time-tested botanicals cleanse and restore without harsh chemicals.',
  },
  {
    title: 'Gentle exfoliation',
    copy: 'Finely ground texture lifts dullness while respecting the skin barrier.',
  },
  {
    title: 'Made for all ages',
    copy: 'Safe, mindful care for kids and adults, suitable for regular use.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Earth creates glow</p>
          <h1>Herbal face and body care that restores natural radiance.</h1>
          <p className="hero-text">
            Mirayae EarthBlush blends pure, herbal ingredients to gently cleanse, nourish, and revive
            skin tone through mindful, natural rituals rooted in tradition.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/shop">
              Explore EarthBlush
            </Link>
            <Link className="button button-secondary" to="/ritual">
              The ritual
            </Link>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <Link className="stat-card is-clickable" to="/brand" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-stage" aria-label="Beauty product display">
          <div className="hero-panel">
            <img
              src={heroStillLife}
              alt="Illustrated arrangement of Mirayae EarthBlush herbal skincare products"
            />
          </div>

          <div className="hero-badges">
            <Link className="floating-card hero-badge is-clickable" to="/brand">
              <span className="floating-label">Gentle care</span>
              <h2>Finely ground herbal blend</h2>
              <p>Soft exfoliation that cleanses without stripping the skin barrier.</p>
            </Link>

            <Link className="floating-card hero-badge is-clickable" to="/ritual">
              <span className="floating-label">All ages</span>
              <h2>Face + body ritual</h2>
              <p>Suitable for kids and adults, designed for regular use.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="benefit-strip shell" aria-label="Brand highlights">
        <Link className="benefit-item is-clickable" to="/brand">
          Pure herbal ingredients
        </Link>
        <Link className="benefit-item is-clickable" to="/brand">
          Rooted in tradition
        </Link>
        <Link className="benefit-item is-clickable" to="/brand">
          Gentle exfoliation
        </Link>
        <Link className="benefit-item is-clickable" to="/brand">
          Safe for all ages
        </Link>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <p className="eyebrow">Traditional ritual</p>
          <h2>Mix, apply, and let earth restore your glow.</h2>
        </div>

        <div className="ritual-grid">
          {rituals.map((ritual) => (
            <Link
              className={`ritual-card ritual-${ritual.accent} is-clickable`}
              to="/ritual"
              key={ritual.title}
            >
              <div className="ritual-visual">
                <img src={ritual.image} alt={ritual.alt} />
              </div>
              <div className="ritual-body">
                <span className="card-kicker">Simple ritual</span>
                <h3>{ritual.title}</h3>
                <p>{ritual.copy}</p>
                <span className="card-link">See the pack</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell product-section">
        <div className="section-heading with-aside">
          <div>
            <p className="eyebrow">EarthBlush essentials</p>
            <h2>Balanced, pure, and gentle enough for daily rituals.</h2>
          </div>
          <p className="section-aside">
            Crafted to cleanse, nourish, and enhance natural radiance without harsh additives.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <Link className="product-card is-clickable" to="/essentials" key={product.name}>
              <div className="product-visual">
                <img src={product.image} alt={product.alt} />
              </div>
              <div className="product-meta">
                <span className="card-kicker">Herbal blend</span>
                <div className="product-header">
                  <h3>{product.name}</h3>
                  <strong>{product.price}</strong>
                </div>
                <p>{product.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell story-section">
        <div className="story-panel">
          <div className="story-copy">
            <p className="eyebrow">Brand overview</p>
            <h2>Mirayae EarthBlush: where earth creates glow.</h2>
            <p>
              Rooted in traditional botanical wisdom, EarthBlush blends herbal ingredients to gently
              cleanse, nourish, and restore the skin&apos;s natural radiance through mindful rituals.
              The formulation focuses on balance, purity, and gentle care for every day.
            </p>
          </div>

          <div className="principle-list">
            {principles.map((item) => (
              <Link className="principle-card is-clickable" to="/brand" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
