import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts.js'
import { getProductImage } from '../data/productImages.js'
import { useCart } from '../context/CartContext.jsx'
import { formatInr } from '../lib/currency.js'

export default function Shop() {
  const { products, loading, error } = useProducts()
  const { addItem } = useCart()

  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Shop</p>
        <h1>EarthBlush essentials, ready for your ritual.</h1>
        <p className="page-lede">
          Choose a pack or the ritual set and add it to your cart for secure UPI checkout.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/cart">
            View cart
          </Link>
          <Link className="button button-secondary" to="/ritual">
            Learn the ritual
          </Link>
        </div>
        {error && <p className="inline-note">{error}</p>}
      </header>

      <section className="product-grid shop-grid">
        {loading && <p className="inline-note">Loading products...</p>}
        {!loading && !products.length && <p className="inline-note">No products available yet.</p>}
        {!loading &&
          products.map((product) => (
            <article className="product-card shop-card" key={product._id}>
              <div className="product-visual">
                <img src={getProductImage(product.imageKey)} alt={`${product.name} illustration`} />
              </div>
              <div className="product-meta">
                <span className="card-kicker">Herbal blend</span>
                <div className="product-header">
                  <h3>{product.name}</h3>
                  <strong>{product.size}</strong>
                </div>
                <p>{product.description}</p>
                <div className="shop-meta">
                  <span className="price-tag">{formatInr(product.price)}</span>
                  <button
                    className="button button-primary button-compact"
                    type="button"
                    onClick={() => addItem(product, 1)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
      </section>
    </div>
  )
}
