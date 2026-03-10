import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import { connectDb } from '../src/config/db.js'
import Product from '../src/models/Product.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const seedProducts = async () => {
  const filePath = path.join(__dirname, '..', 'seed', 'products.json')
  const raw = await fs.readFile(filePath, 'utf-8')
  const products = JSON.parse(raw)

  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log(`Seeded ${products.length} products`)
}

const run = async () => {
  try {
    await connectDb()
    await seedProducts()
    process.exit(0)
  } catch (error) {
    console.error('Seed failed', error)
    process.exit(1)
  }
}

run()
