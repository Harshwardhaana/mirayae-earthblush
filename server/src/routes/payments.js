import { Router } from 'express'
import Order from '../models/Order.js'
import { verifySignature } from '../utils/razorpay.js'

const router = Router()

router.post('/verify', async (req, res) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body || {}
    if (!orderId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ message: 'Missing payment details' })
    }

    const order = await Order.findById(orderId)
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    if (order.payment?.orderId !== razorpayOrderId) {
      return res.status(400).json({ message: 'Order mismatch' })
    }

    const valid = verifySignature({
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
    })

    if (!valid) {
      order.payment.status = 'failed'
      await order.save()
      return res.status(400).json({ message: 'Payment verification failed' })
    }

    order.payment.status = 'paid'
    order.payment.paymentId = razorpayPaymentId
    order.payment.signature = razorpaySignature
    order.status = 'paid'
    await order.save()

    return res.json({ status: 'paid' })
  } catch (error) {
    return res.status(500).json({ message: 'Payment verification failed' })
  }
})

export default router
