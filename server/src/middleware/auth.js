import jwt from 'jsonwebtoken'

const getToken = (req) => {
  const header = req.headers.authorization || ''
  const [type, token] = header.split(' ')
  if (type === 'Bearer' && token) {
    return token
  }
  return null
}

export const requireAuth = (req, res, next) => {
  const token = getToken(req)
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' })
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: payload.sub, email: payload.email }
    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

export const optionalAuth = (req, _res, next) => {
  const token = getToken(req)
  if (!token) {
    req.user = null
    return next()
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: payload.sub, email: payload.email }
  } catch (error) {
    req.user = null
  }
  return next()
}
