import React from 'react'
import HeroSection from './HeroSection'
import AboutSection from './AboutSection'

// The Comics category is the current comics experience, moved here
// UNCHANGED in look and function — same hero, same catalog, same readers.
export default function ComicsPage() {
  const scrollToAbout = () => {
    const el = document.getElementById('about')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <HeroSection onExplore={scrollToAbout} />
      <AboutSection />
    </>
  )
}
