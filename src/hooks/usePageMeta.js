import { useEffect } from 'react'
import { siteConfig } from '../data/siteConfig'

function setMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Per-page title, description and Open Graph tags for the SPA.
 * Each page passes a unique title so tabs and shares never duplicate.
 */
export default function usePageMeta({ title, description, image }) {
  useEffect(() => {
    const full = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | Residential & Commercial Developments`
    const desc = description || siteConfig.description
    document.title = full
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', desc)
    setMeta('name', 'twitter:title', full)
    setMeta('name', 'twitter:description', desc)
    if (image) setMeta('property', 'og:image', new URL(image, window.location.href).href)
    if (siteConfig.siteUrl) setMeta('property', 'og:url', siteConfig.siteUrl + window.location.hash)
  }, [title, description, image])
}
