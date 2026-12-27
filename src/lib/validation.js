const OBJECT_ID = /^[a-f0-9]{24}$/i
const MAX_QUANTITY = 99
const ADDRESS_FIELDS = ['name', 'street', 'city', 'state', 'zipCode', 'country']

export function isObjectId(value) {
  return typeof value === 'string' && OBJECT_ID.test(value)
}

// Whole number from 1 to 99, or null.
export function parseQuantity(value) {
  if (typeof value !== 'number' || !Number.isInteger(value)) return null
  return value >= 1 && value <= MAX_QUANTITY ? value : null
}

// Query-string integer clamped to [1, max]; falls back when missing or invalid.
export function parsePositiveInt(value, fallback, max) {
  const n = Number.parseInt(value, 10)
  if (!Number.isFinite(n) || n < 1) return fallback
  return Math.min(n, max)
}

export function discountedPrice(product) {
  return product.discount > 0
    ? product.price - (product.price * product.discount / 100)
    : product.price
}

function isHttpUrl(value) {
  if (typeof value !== 'string' || value.length > 2000) return false
  try {
    const { protocol } = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

function isText(value, max) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= max
}

// Returns only the known address fields, or null if any is missing or too long.
export function parseAddress(data) {
  if (!data || typeof data !== 'object') return null
  const address = {}
  for (const field of ADDRESS_FIELDS) {
    if (!isText(data[field], 200)) return null
    address[field] = data[field].trim()
  }
  return address
}

// Validates a product body. With partial=true (updates) missing fields are skipped.
// Returns { data } or { error }.
export function parseProduct(body, { partial = false } = {}) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request body' }
  const data = {}
  const has = (field) => body[field] !== undefined

  if (has('name') || !partial) {
    if (!isText(body.name, 200)) return { error: 'name is required (max 200 characters)' }
    data.name = body.name.trim()
  }
  if (has('description') || !partial) {
    if (!isText(body.description, 5000)) return { error: 'description is required (max 5000 characters)' }
    data.description = body.description.trim()
  }
  if (has('price') || !partial) {
    const price = Number(body.price)
    if (body.price === null || body.price === '' || !Number.isFinite(price) || price <= 0 || price > 1e7) {
      return { error: 'price must be a positive number' }
    }
    data.price = price
  }
  if (has('categoryId') || !partial) {
    if (!isObjectId(body.categoryId)) return { error: 'categoryId is not a valid ID' }
    data.categoryId = body.categoryId
  }
  if (has('discount')) {
    const discount = Number(body.discount)
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      return { error: 'discount must be between 0 and 100' }
    }
    data.discount = discount
  }
  if (has('stock')) {
    const stock = Number(body.stock)
    if (!Number.isInteger(stock) || stock < 0 || stock > 1e6) {
      return { error: 'stock must be a whole number, 0 or more' }
    }
    data.stock = stock
  }
  if (has('images')) {
    if (!Array.isArray(body.images) || body.images.length > 10 || !body.images.every(isHttpUrl)) {
      return { error: 'images must be a list of up to 10 http(s) URLs' }
    }
    data.images = body.images
  }
  for (const flag of ['featured', 'active']) {
    if (has(flag)) {
      if (typeof body[flag] !== 'boolean') return { error: `${flag} must be true or false` }
      data[flag] = body[flag]
    }
  }

  if (partial && Object.keys(data).length === 0) return { error: 'No valid fields to update' }
  return { data }
}

export function parseCategory(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request body' }
  if (!isText(body.name, 100)) return { error: 'Category name is required (max 100 characters)' }

  const data = { name: body.name.trim() }
  if (body.description != null) {
    if (typeof body.description !== 'string' || body.description.length > 500) {
      return { error: 'description must be text (max 500 characters)' }
    }
    data.description = body.description
  }
  if (body.image != null) {
    const isLocalPath = typeof body.image === 'string' && body.image.startsWith('/') && !body.image.startsWith('//')
    if (!isLocalPath && !isHttpUrl(body.image)) return { error: 'image must be an http(s) URL or a site path' }
    data.image = body.image
  }
  return { data }
}
