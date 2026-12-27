export const DEMO_USER_ID = 'demo-user'

// ADMIN_EMAILS is a comma-separated list.
export function parseAdminEmails(value) {
  return (value || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

// The demo login is public, so it is never an admin even if its email is listed.
export function isAdminUser(user, adminEmails) {
  if (!user || typeof user.email !== 'string' || user.id === DEMO_USER_ID) return false
  return adminEmails.includes(user.email.trim().toLowerCase())
}
