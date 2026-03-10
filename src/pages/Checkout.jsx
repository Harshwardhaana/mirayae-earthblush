import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { apiRequest } from '../lib/api.js'
import { formatInr } from '../lib/currency.js'

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })

const defaultForm = {
  name: '',
  email: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  postalCode: '',
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(defaultForm)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const total = useMemo(() => subtotal, [subtotal])

  useEffect(() => {
    if (user) {
      setForm((current) => ({
        ...current,
        name: current.name || user.name || '',
        email: current.email || user.email || '',
      }))
    }
  }, [user])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const validate = () => {
    if (!form.name || !form.email || !form.phone) {
      return 'Name, email, and phone are required'
    }
    if (!form.line1 || !form.city || !form.state || !form.postalCode) {
      return 'Complete shipping address is required'
    }
    return ''
  }

  const handlePayment = async () => {
    setError('')
    if (!items.length) {
      setError('Your cart is empty')
      return
    }
    const validation = validate()
    if (validation) {
      setError(validation)
      return
    }

    setProcessing(true)
    try {
      const payload = {
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        contact: {
          name: form.name,
          email: form.email,
          phone: form.phone,
        },
        shippingAddress: {
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: 'India',
        },
      }

      const order = await apiRequest('/api/orders', {
        method: 'POST',
        body: payload,
        token,
      })

      const ok = await loadRazorpay()
      if (!ok) {
        throw new Error('Razorpay SDK failed to load')
      }

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Mirayae EarthBlush',
        description: 'UPI checkout',
        order_id: order.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          source: 'Mirayae EarthBlush store',
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: 'Pay with UPI',
                instruments: [{ method: 'upi' }],
              },
            },
            sequence: ['block.upi'],
            preferences: {
              show_default_blocks: false,
            },
          },
        },
        handler: async (response) => {
          await apiRequest('/api/payments/verify', {
            method: 'POST',
            body: {
              orderId: order.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            },
          })
          clearCart()
          navigate(`/account?order=${order.orderId}`)
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.on('payment.failed', (response) => {
        setError(response.error?.description || 'Payment failed. Please try again.')
      })
      razorpay.open()
    } catch (err) {
      setError(err.message || 'Checkout failed')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="page shell">
      <header className="page-hero">
        <p className="eyebrow">Checkout</p>
        <h1>Complete your order with secure UPI.</h1>
        <p className="page-lede">
          Enter your details and confirm payment with Razorpay UPI.
        </p>
      </header>

      {!items.length && (
        <section className="empty-state">
          <p>Your cart is empty.</p>
          <Link className="button button-primary" to="/shop">
            Shop products
          </Link>
        </section>
      )}

      {items.length > 0 && (
        <section className="checkout-layout">
          <div className="checkout-form info-card">
            <h3>Shipping details</h3>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="line1">Address line 1</label>
                <input id="line1" name="line1" value={form.line1} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="line2">Address line 2</label>
                <input id="line2" name="line2" value={form.line2} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="city">City</label>
                <input id="city" name="city" value={form.city} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="state">State</label>
                <input id="state" name="state" value={form.state} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="postalCode">Postal code</label>
                <input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} />
              </div>
            </div>
            {error && <p className="inline-note error">{error}</p>}
            <button
              className="button button-primary"
              type="button"
              onClick={handlePayment}
              disabled={processing}
            >
              {processing ? 'Processing...' : 'Pay with UPI'}
            </button>
            <p className="fineprint">
              By placing your order, you agree to the payment terms and confirm your details are correct.
            </p>
          </div>

          <aside className="checkout-summary info-card">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatInr(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>Calculated on payment</strong>
            </div>
            <div className="summary-row total">
              <span>Estimated total</span>
              <strong>{formatInr(total)}</strong>
            </div>
            <Link className="button button-secondary" to="/cart">
              Edit cart
            </Link>
          </aside>
        </section>
      )}
    </div>
  )
}
