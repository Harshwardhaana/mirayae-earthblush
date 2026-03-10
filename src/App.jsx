import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Ritual from './pages/Ritual.jsx'
import Essentials from './pages/Essentials.jsx'
import Shop from './pages/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Account from './pages/Account.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import BrandStory from './pages/BrandStory.jsx'
import HowToUse from './pages/HowToUse.jsx'
import Ingredients from './pages/Ingredients.jsx'
import RoutineGuide from './pages/RoutineGuide.jsx'
import Faq from './pages/Faq.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Shipping from './pages/Shipping.jsx'
import Contact from './pages/Contact.jsx'
import Journal from './pages/Journal.jsx'
import Community from './pages/Community.jsx'
import Wholesale from './pages/Wholesale.jsx'
import NotFound from './pages/NotFound.jsx'
import { useCart } from './context/CartContext.jsx'
import { useAuth } from './context/AuthContext.jsx'

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light'
  }
  const storedTheme = window.localStorage.getItem('theme')
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
  return prefersDark ? 'dark' : 'light'
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { totalItems } = useCart()
  const { user } = useAuth()
  const navClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const root = document.documentElement
    const prefersFine = window.matchMedia?.('(pointer: fine)')?.matches
    if (!prefersFine) {
      return
    }

    let frameId = null
    const setPosition = (x, y) => {
      root.style.setProperty('--cursor-x', `${x}px`)
      root.style.setProperty('--cursor-y', `${y}px`)
    }

    const handleMove = (event) => {
      const { clientX, clientY } = event
      if (frameId) {
        cancelAnimationFrame(frameId)
      }
      frameId = requestAnimationFrame(() => setPosition(clientX, clientY))
    }

    const handleHover = (event) => {
      const isInteractive = event.target.closest(
        'a, button, summary, .is-clickable, .nav-link, .menu-toggle, .theme-toggle, .nav-theme-toggle, .nav-shop',
      )
      if (isInteractive) {
        root.classList.add('cursor-active')
      } else {
        root.classList.remove('cursor-active')
      }
    }

    const handleDown = () => root.classList.add('cursor-pressed')
    const handleUp = () => root.classList.remove('cursor-pressed')

    setPosition(window.innerWidth / 2, window.innerHeight / 2)

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerover', handleHover, { passive: true })
    document.addEventListener('pointerout', handleHover, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    window.addEventListener('pointerup', handleUp, { passive: true })

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId)
      }
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerover', handleHover)
      document.removeEventListener('pointerout', handleHover)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      root.classList.remove('cursor-active', 'cursor-pressed')
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className={`landing-page ${menuOpen ? 'nav-open' : ''}`}>
      <div className="cursor-layer" aria-hidden="true">
        <div className="cursor-dot" />
        <div className="cursor-ring" />
      </div>
      <ScrollToTop />
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="topbar">
        <div className="shell topbar-inner">
          <Link className="brand" to="/">
            <span className="brand-mark">Mirayae</span>
          </Link>

          <nav
            className={`topbar-nav ${menuOpen ? 'open' : ''}`}
            aria-label="Primary"
            id="primary-nav"
          >
            <NavLink className={navClass} to="/ritual" onClick={() => setMenuOpen(false)}>
              Ritual
            </NavLink>
            <NavLink className={navClass} to="/essentials" onClick={() => setMenuOpen(false)}>
              Essentials
            </NavLink>
            <NavLink className={navClass} to="/shop" onClick={() => setMenuOpen(false)}>
              Shop
            </NavLink>
            <NavLink className={navClass} to="/brand" onClick={() => setMenuOpen(false)}>
              Brand story
            </NavLink>
            <NavLink className={navClass} to="/journal" onClick={() => setMenuOpen(false)}>
              Journal
            </NavLink>
            <NavLink className={navClass} to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </NavLink>
            <NavLink className={navClass} to="/cart" onClick={() => setMenuOpen(false)}>
              Cart{totalItems ? ` (${totalItems})` : ''}
            </NavLink>
            <NavLink className={navClass} to="/account" onClick={() => setMenuOpen(false)}>
              {user ? 'Account' : 'Sign in'}
            </NavLink>
            <div className="nav-mobile-actions">
              <button
                className="nav-theme-toggle"
                type="button"
                onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
                aria-pressed={theme === 'dark'}
              >
                {theme === 'dark' ? 'Light theme' : 'Dark theme'}
              </button>
              <Link className="nav-shop" to="/shop" onClick={() => setMenuOpen(false)}>
                Shop now
              </Link>
            </div>
          </nav>

          <div className="topbar-actions">
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? 'Close menu' : 'Menu'}
            </button>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <Link className="topbar-cta" to="/shop" onClick={() => setMenuOpen(false)}>
              Shop now
            </Link>
          </div>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ritual" element={<Ritual />} />
          <Route path="/essentials" element={<Essentials />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/brand" element={<BrandStory />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/routine-guide" element={<RoutineGuide />} />
          <Route path="/faqs" element={<Faq />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/community" element={<Community />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {location.pathname === '/' && (
        <section className="footer-cta shell">
          <div>
            <p className="eyebrow">Key attributes</p>
            <h2>Pure herbal ingredients. Gentle exfoliation. Suitable for all ages.</h2>
          </div>
          <Link className="button button-primary" to="/essentials">
            Start the ritual
          </Link>
        </section>
      )}

      <footer className="site-footer" aria-label="Site footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <span className="footer-logo">Mirayae</span>
            <p>
              EarthBlush is a face and body pack rooted in traditional herbal care, crafted to
              cleanse, nourish, and revive natural radiance through gentle rituals.
            </p>
            <span className="footer-note">Pure. Balanced. Ritual-ready.</span>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/ritual">Ritual</Link>
            <Link to="/essentials">Essentials</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/brand">Brand story</Link>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <Link to="/cart">Cart</Link>
            <Link to="/account">Account</Link>
            <Link to="/how-to-use">How to use</Link>
            <Link to="/ingredients">Ingredients</Link>
            <Link to="/routine-guide">Routine guide</Link>
            <Link to="/faqs">FAQs</Link>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <Link to="/contact">Contact</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/community">Community</Link>
            <Link to="/wholesale">Wholesale</Link>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>© 2026 Mirayae EarthBlush. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/shipping">Shipping</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
