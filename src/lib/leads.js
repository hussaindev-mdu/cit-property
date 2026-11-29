import { siteConfig } from '../data/siteConfig'

export const isValidPhone = (v) => {
  const digits = v.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13 && /^[+\d\s()-]+$/.test(v)
}
export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

/**
 * POSTs a lead to the configured form endpoint.
 * Returns true when sent, false when no endpoint is configured.
 * Throws on network / server errors.
 */
export async function sendLead(payload) {
  const { endpoint, extraFields } = siteConfig.form
  if (!endpoint) return false
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...extraFields, ...payload, page: window.location.href }),
  })
  if (!res.ok) throw new Error('send-failed')
  return true
}
