import { Router } from 'express'
import Product from '../models/Product.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const products = await Product.find({ active: true }).sort({ createdAt: -1 }).lean()
    return res.json({ products })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load products' })
  }
})

export default router
