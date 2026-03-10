import { useEffect, useState } from 'react'
import { apiRequest } from '../lib/api.js'
import { fallbackProducts } from '../data/fallbackProducts.js'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    apiRequest('/api/products')
      .then((data) => {
        if (!isMounted) return
        setProducts(data.products || [])
        setError('')
      })
      .catch(() => {
        if (!isMounted) return
        setProducts(fallbackProducts)
        setError('Using offline catalog')
      })
      .finally(() => {
        if (!isMounted) return
        setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return { products, loading, error }
}
