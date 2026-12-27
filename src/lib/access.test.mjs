import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEMO_USER_ID, isAdminUser, parseAdminEmails } from './access.js'

const admins = parseAdminEmails(' Owner@Example.com, second@example.com ,, ')

test('parseAdminEmails trims, lowercases and drops empty entries', () => {
  assert.deepEqual(admins, ['owner@example.com', 'second@example.com'])
  assert.deepEqual(parseAdminEmails(undefined), [])
  assert.deepEqual(parseAdminEmails(''), [])
})

test('a listed email is an admin, case-insensitively', () => {
  assert.equal(isAdminUser({ id: 'u1', email: 'owner@example.com' }, admins), true)
  assert.equal(isAdminUser({ id: 'u1', email: 'OWNER@example.com' }, admins), true)
})

test('an unlisted or look-alike email is not an admin', () => {
  assert.equal(isAdminUser({ id: 'u2', email: 'shopper@example.com' }, admins), false)
  assert.equal(isAdminUser({ id: 'u2', email: 'owner@example.com.evil.test' }, admins), false)
  assert.equal(isAdminUser({ id: 'u2', email: 'xowner@example.com' }, admins), false)
})

test('missing user or email is not an admin', () => {
  assert.equal(isAdminUser(null, admins), false)
  assert.equal(isAdminUser(undefined, admins), false)
  assert.equal(isAdminUser({ id: 'u3' }, admins), false)
  assert.equal(isAdminUser({ id: 'u3', email: '' }, admins), false)
  assert.equal(isAdminUser({ id: 'u3', email: ['owner@example.com'] }, admins), false)
})

test('nobody is an admin when the list is empty', () => {
  assert.equal(isAdminUser({ id: 'u1', email: 'owner@example.com' }, []), false)
  assert.equal(isAdminUser({ id: 'u1', email: '' }, parseAdminEmails('')), false)
})

test('the demo user is never an admin, even if its email is listed', () => {
  assert.equal(isAdminUser({ id: DEMO_USER_ID, email: 'owner@example.com' }, admins), false)
})
