import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { OG_IMAGE, canonical, fullTitle, notFound, pages } from '../data/seo'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Keeps <title>, description, canonical and Open Graph tags in sync with
 * the current route. Copy lives in src/data/seo.js; the build writes the same
 * tags into each page's static HTML, so this only matters after client-side
 * navigation. Pass `{ notFound: true }` from the 404 page.
 */
export default function usePageMeta({ notFound: is404 = false, image } = {}) {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const entry = is404 ? notFound : pages[path] || notFound
    const title = is404 || !pages[path] ? `${notFound.title} | Neerora Township` : fullTitle(path, entry.title)
    const url = is404 || !pages[path] ? '' : canonical(path)
    const img = image ? new URL(image, window.location.href).href : OG_IMAGE

    document.title = title
    setMeta('name', 'description', entry.description)
    setMeta('name', 'robots', entry.noindex ? 'noindex' : '')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', entry.description)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', entry.description)
    if (url) setCanonical(url)
  }, [pathname, is404, image])
}
