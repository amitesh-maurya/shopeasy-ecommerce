import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  discountedPrice,
  isObjectId,
  parseAddress,
  parseCategory,
  parsePositiveInt,
  parseProduct,
  parseQuantity,
} from './validation.js'

const CATEGORY_ID = '64b7f0c2a1d3e4f5a6b7c8d9'
const product = { name: 'Lamp', description: 'A desk lamp', price: 20, categoryId: CATEGORY_ID }

test('isObjectId accepts 24 hex characters only', () => {
  assert.equal(isObjectId(CATEGORY_ID), true)
  assert.equal(isObjectId('elec-1'), false)
  assert.equal(isObjectId(CATEGORY_ID + '0'), false)
  assert.equal(isObjectId({ $ne: null }), false)
  assert.equal(isObjectId(undefined), false)
})

test('parseQuantity accepts whole numbers from 1 to 99', () => {
  assert.equal(parseQuantity(1), 1)
  assert.equal(parseQuantity(99), 99)
})

test('parseQuantity rejects zero, negatives, fractions, strings and huge values', () => {
  for (const value of [0, -1, 1.5, '2', null, undefined, NaN, Infinity, 100, 1e9]) {
    assert.equal(parseQuantity(value), null, String(value))
  }
})

test('parsePositiveInt clamps and falls back', () => {
  assert.equal(parsePositiveInt('3', 1, 50), 3)
  assert.equal(parsePositiveInt('500', 12, 50), 50)
  assert.equal(parsePositiveInt('0', 12, 50), 12)
  assert.equal(parsePositiveInt('-4', 12, 50), 12)
  assert.equal(parsePositiveInt('abc', 12, 50), 12)
  assert.equal(parsePositiveInt(null, 12, 50), 12)
})

test('discountedPrice applies a percentage discount', () => {
  assert.equal(discountedPrice({ price: 200, discount: 25 }), 150)
  assert.equal(discountedPrice({ price: 200, discount: 0 }), 200)
})

test('parseAddress keeps only the known fields', () => {
  const address = parseAddress({
    name: 'A', street: '1 Road', city: 'Pune', state: 'MH', zipCode: '411001', country: 'IN',
    userId: 'someone-else', isDefault: true, id: 'forced-id',
  })
  assert.deepEqual(Object.keys(address).sort(), ['city', 'country', 'name', 'state', 'street', 'zipCode'])
})

test('parseAddress rejects missing, non-text and oversized fields', () => {
  const base = { name: 'A', street: '1 Road', city: 'Pune', state: 'MH', zipCode: '411001', country: 'IN' }
  assert.equal(parseAddress(null), null)
  assert.equal(parseAddress('x'), null)
  assert.equal(parseAddress({ ...base, city: undefined }), null)
  assert.equal(parseAddress({ ...base, city: { $gt: '' } }), null)
  assert.equal(parseAddress({ ...base, street: 'x'.repeat(201) }), null)
})

test('parseProduct accepts a valid product', () => {
  const { data, error } = parseProduct({ ...product, discount: 10, stock: 5, images: ['https://example.com/a.jpg'] })
  assert.equal(error, undefined)
  assert.equal(data.price, 20)
  assert.deepEqual(data.images, ['https://example.com/a.jpg'])
})

test('parseProduct rejects bad prices', () => {
  for (const price of [0, -5, 'free', null, '', Infinity]) {
    assert.ok(parseProduct({ ...product, price }).error, String(price))
  }
})

test('parseProduct rejects out-of-range discount and stock', () => {
  assert.ok(parseProduct({ ...product, discount: 101 }).error)
  assert.ok(parseProduct({ ...product, discount: -1 }).error)
  assert.ok(parseProduct({ ...product, stock: -1 }).error)
  assert.ok(parseProduct({ ...product, stock: 1.5 }).error)
})

test('parseProduct rejects non-http image URLs', () => {
  assert.ok(parseProduct({ ...product, images: ['javascript:alert(1)'] }).error)
  assert.ok(parseProduct({ ...product, images: ['data:text/html,<script>'] }).error)
  assert.ok(parseProduct({ ...product, images: 'https://example.com/a.jpg' }).error)
})

test('parseProduct rejects a bad category id and missing required fields', () => {
  assert.ok(parseProduct({ ...product, categoryId: 'electronics' }).error)
  assert.ok(parseProduct({ ...product, name: '' }).error)
  assert.ok(parseProduct({ name: 'Lamp' }).error)
  assert.ok(parseProduct(null).error)
})

test('parseProduct in partial mode validates only what is sent', () => {
  assert.deepEqual(parseProduct({ stock: 3 }, { partial: true }).data, { stock: 3 })
  assert.ok(parseProduct({ price: -1 }, { partial: true }).error)
  assert.ok(parseProduct({}, { partial: true }).error)
  assert.ok(parseProduct({ active: 'yes' }, { partial: true }).error)
})

test('parseProduct ignores fields that are not part of a product', () => {
  const { data } = parseProduct({ ...product, id: 'forced', createdAt: 'x', reviews: [] })
  assert.deepEqual(Object.keys(data).sort(), ['categoryId', 'description', 'name', 'price'])
})

test('parseCategory validates name and image', () => {
  assert.deepEqual(parseCategory({ name: ' Books ' }).data, { name: 'Books' })
  assert.ok(parseCategory({}).error)
  assert.ok(parseCategory({ name: 'x'.repeat(101) }).error)
  assert.ok(parseCategory({ name: 'Books', image: 'javascript:alert(1)' }).error)
  assert.ok(parseCategory({ name: 'Books', image: '//evil.test/x.png' }).error)
  assert.equal(parseCategory({ name: 'Books', image: '/api/placeholder/400/300' }).error, undefined)
})
