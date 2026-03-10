import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Not found</p>
        <h1>This page is not available.</h1>
        <p className="page-lede">
          The page you&apos;re looking for has moved or no longer exists. Return home to keep
          exploring EarthBlush.
        </p>
        <div className="page-actions">
          <Link className="button button-primary" to="/">
            Back to home
          </Link>
          <Link className="button button-secondary" to="/essentials">
            Explore essentials
          </Link>
        </div>
      </header>
    </div>
  )
}
