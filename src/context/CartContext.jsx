import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_KEY = 'mirayae_cart'

const loadCart = () => {
  if (typeof window === 'undefined') {
    return []
  }
  const stored = window.localStorage.getItem(CART_KEY)
  if (!stored) {
    return []
  }
  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items))
    }
  }, [items])

  const addItem = (product, quantity = 1) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1)
    setItems((current) => {
      const existing = current.find((item) => item.productId === product._id)
      if (existing) {
        return current.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + safeQuantity }
            : item,
        )
      }
      return [
        ...current,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          size: product.size || '',
          imageKey: product.imageKey,
          quantity: safeQuantity,
        },
      ]
    })
  }

  const updateQuantity = (productId, quantity) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1)
    setItems((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: safeQuantity } : item,
      ),
    )
  }

  const removeItem = (productId) => {
    setItems((current) => current.filter((item) => item.productId !== productId))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    }),
    [items, totalItems, subtotal],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
