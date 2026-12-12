import React, { useRef, useEffect, useState } from 'react'
const ThreeBackground = React.lazy(() => import('./components/ThreeBackground'))
import Navbar from './components/Navbar'
import HubPage from './components/HubPage'
import ComicsPage from './components/ComicsPage'
import CategoryPage from './components/CategoryPage'
import Footer from './components/Footer'
import { CATEGORIES } from './data/categories'

// Hash routing (no extra dependency, works on GitHub Pages with base './'):
//   #/            -> studio hub
//   #/comics      -> Comics category (the current comics experience, unchanged)
//   #/books, #/journals, #/pre-learning, #/colouring -> "Coming soon" shells
// Unknown hashes fall back to the hub.
function getRoute() {
  const hash = window.location.hash.replace(/^#/, '')
  const slug = hash.replace(/^\//, '').split('/')[0]
  if (!slug) return 'hub'
  if (CATEGORIES.some((c) => c.slug === slug)) return slug
  return 'hub'
}

export default function App() {
  const scrollProgress = useRef(0)
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        const progress = window.scrollY / totalScroll
        scrollProgress.current = Math.min(Math.max(progress, 0), 1)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const category = CATEGORIES.find((c) => c.slug === route)

  return (
    <div className="relative min-h-screen selection:bg-vermilion selection:text-white bg-charcoal-900/80 text-washi-100">
      {/* 3D Three.js Camera Spline Background */}
      <React.Suspense fallback={null}><ThreeBackground scrollProgress={scrollProgress} route={route} /></React.Suspense>

      {/* Navigation */}
      <Navbar route={route} />

      {/* Main Content — smooth fade/slide switch between categories */}
      <main className="relative z-10 flex flex-col">
        {/* Keyed by route: content swaps instantly, new page fades/slides in
            via CSS (compositor-driven, never blocked on a slow frame). */}
        <div key={route} className="flex flex-col page-switch-in">
          {route === 'hub' && <HubPage />}
          {route === 'comics' && <ComicsPage />}
          {category && category.status === 'soon' && (
            <CategoryPage category={category} />
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
