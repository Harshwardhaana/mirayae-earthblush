import { Router } from 'express'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { optionalAuth, requireAuth } from '../middleware/auth.js'
import { getRazorpayClient } from '../utils/razorpay.js'

const router = Router()

const getShippingFee = () => {
  const fee = Number(process.env.SHIPPING_FEE || 0)
  return Number.isFinite(fee) ? fee : 0
}

const normalizeItems = (items = []) =>
  items
    .map((item) => ({
      productId: item.productId || item.product || '',
      quantity: Number(item.quantity || item.qty || 1),
    }))
    .filter((item) => mongoose.isValidObjectId(item.productId))
    .map((item) => ({
      ...item,
      quantity: item.quantity > 0 ? item.quantity : 1,
    }))

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { items, contact = {}, shippingAddress = {} } = req.body || {}
    const normalized = normalizeItems(items)
    if (!normalized.length) {
      return res.status(400).json({ message: 'Cart is empty' })
    }
    if (!req.user?.id && !contact.email) {
      return res.status(400).json({ message: 'Email is required for guest checkout' })
    }
    if (!contact.name || !contact.phone) {
      return res.status(400).json({ message: 'Name and phone are required' })
    }
    if (!shippingAddress.line1 || !shippingAddress.city || !shippingAddress.state || !shippingAddress.postalCode) {
      return res.status(400).json({ message: 'Shipping address is incomplete' })
    }

    const productIds = normalized.map((item) => item.productId)
    const products = await Product.find({ _id: { $in: productIds }, active: true }).lean()
    if (!products.length) {
      return res.status(400).json({ message: 'Products not available' })
    }
    const productMap = new Map(products.map((product) => [product._id.toString(), product]))

    const orderItems = []
    for (const item of normalized) {
      const product = productMap.get(item.productId.toString())
      if (!product) {
        return res.status(400).json({ message: 'Some items are unavailable' })
      }
      const quantity = item.quantity
      const lineSubtotal = product.price * quantity
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
        imageKey: product.imageKey,
        subtotal: lineSubtotal,
      })
    }

    const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0)
    const shipping = getShippingFee()
    const total = subtotal + shipping

    let razorpay
    try {
      razorpay = getRazorpayClient()
    } catch (error) {
      return res.status(503).json({ message: 'Payment gateway is not configured' })
    }
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(total * 100),
      currency: 'INR',
      receipt: `mirayae_${Date.now()}`,
      payment_capture: 1,
    })

    const order = await Order.create({
      user: req.user?.id || null,
      email: contact.email || req.user?.email || '',
      contact: {
        name: contact.name || '',
        phone: contact.phone || '',
      },
      shippingAddress: {
        line1: shippingAddress.line1 || '',
        line2: shippingAddress.line2 || '',
        city: shippingAddress.city || '',
        state: shippingAddress.state || '',
        postalCode: shippingAddress.postalCode || '',
        country: shippingAddress.country || 'India',
      },
      items: orderItems,
      subtotal,
      shipping,
      total,
      currency: 'INR',
      status: 'pending',
      payment: {
        provider: 'razorpay',
        status: 'created',
        orderId: razorpayOrder.id,
      },
    })

    return res.status(201).json({
      orderId: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create order' })
  }
})

router.get('/me', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).lean()
    return res.json({ orders })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load orders' })
  }
})

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id }).lean()
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }
    return res.json({ order })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load order' })
  }
})

export default router
