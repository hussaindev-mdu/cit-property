import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import { BrochureProvider } from './context/BrochureContext'
import Home from './pages/Home'

// Inner pages load on demand to keep the first paint fast on mobile networks.
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const NeeroraTownship = lazy(() => import('./pages/NeeroraTownship'))
const Location = lazy(() => import('./pages/Location'))
const Contact = lazy(() => import('./pages/Contact'))
const Testimonials = lazy(() => import('./pages/Testimonials'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return <div className="min-h-[100svh] bg-navy-deep" aria-busy="true" aria-label="Loading page" />
}

const page = (el) => <Suspense fallback={<PageFallback />}>{el}</Suspense>

// Real URLs (/about, not /#/about) so search engines index every page.
// scripts/build-seo.mjs writes an HTML file per route for GitHub Pages.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BrochureProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={page(<About />)} />
            <Route path="projects" element={page(<Projects />)} />
            <Route path="projects/neerora-township" element={page(<NeeroraTownship />)} />
            {/* Amenities now live on the project page; keep old links working */}
            <Route path="amenities" element={<Navigate to="/projects/neerora-township?section=amenities" replace />} />
            <Route path="location" element={page(<Location />)} />
            <Route path="testimonials" element={page(<Testimonials />)} />
            <Route path="contact" element={page(<Contact />)} />
            <Route path="*" element={page(<NotFound />)} />
          </Route>
        </Routes>
        </BrochureProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
