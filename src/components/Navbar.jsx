import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  AnimatedGithub,
  AnimatedSparkles,
  AnimatedBookOpen,
  AnimatedNotebookPen,
  AnimatedShapes,
  AnimatedPalette,
} from './icons/AnimatedIcons'
import { CATEGORIES } from '../data/categories'

// One animated icon per category in the header. The whole pill is the hover
// target (motion.a whileHover) and the icon inherits it, so the animation
// plays wherever the cursor is inside the pill — not only on the icon.
const CATEGORY_ICONS = {
  comics: { Icon: AnimatedSparkles, className: 'text-radha-gold' },
  books: { Icon: AnimatedBookOpen, className: 'text-amber-300' },
  journals: { Icon: AnimatedNotebookPen, className: 'text-sky-300' },
  'pre-learning': { Icon: AnimatedShapes, className: 'text-yellow-300' },
  colouring: { Icon: AnimatedPalette, className: 'text-pink-300' },
}

function CategoryIcon({ slug, className = 'w-3.5 h-3.5' }) {
  const entry = CATEGORY_ICONS[slug]
  if (!entry) return null
  const { Icon, className: colorClass } = entry
  return <Icon inheritHover className={`${className} ${colorClass}`} />
}

export default function Navbar({ route = 'hub' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const goHub = () => {
    setMobileMenuOpen(false)
    window.location.hash = '#/'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const categoryLinkClasses = (slug) =>
    `px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
      route === slug
        ? 'text-radha-gold bg-radha-gold/10'
        : 'text-washi-200 hover:text-white hover:bg-white/10'
    }`

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cosmic-950/95 backdrop-blur-md border-b border-radha-gold/30 py-2.5 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-cosmic-950/90 via-cosmic-950/60 to-transparent backdrop-blur-[4px] border-b border-washi-100/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={goHub}
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-washi-300/30 shadow-md group-hover:scale-105 group-hover:border-radha-gold transition-all duration-300 bg-cosmic-900 flex items-center justify-center">
            <img
              src="./assets/yugala_logo.jpg"
              alt="YUGALA Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-lg sm:text-xl font-bold tracking-widest text-washi-100 flex items-center gap-2 group-hover:text-radha-gold transition-colors">
              YUGALA <span className="text-[10px] text-radha-gold font-mono tracking-widest uppercase font-semibold px-1.5 py-0.5 border border-radha-gold/40 rounded bg-cosmic-900/60">STUDIO</span>
            </span>
            <span className="text-[10px] text-washi-400 font-mono tracking-wider hidden sm:inline">Stories • Learning • Creativity</span>
          </div>
        </div>

        {/* Desktop Category Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {CATEGORIES.map((cat) => (
            <motion.a
              key={cat.slug}
              href={`#/${cat.slug}`}
              className={categoryLinkClasses(cat.slug)}
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
            >
              <span className="flex items-center gap-1.5">
                <CategoryIcon slug={cat.slug} />
                {cat.name}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Right Action: GitHub & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <motion.a
            href="https://github.com/bnreddy-dev/yugala"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-washi-200 hover:text-white bg-cosmic-900/70 hover:bg-cosmic-800 border border-washi-300/20 hover:border-radha-gold/50 rounded-lg transition-all flex items-center gap-2 shadow group"
            initial="initial"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
          >
            <AnimatedGithub inheritHover className="w-4 h-4 text-washi-300 group-hover:text-radha-gold transition-colors" />
            <span className="hidden sm:inline">GitHub</span>
          </motion.a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-washi-200 hover:text-white bg-cosmic-900/60 border border-washi-300/20 rounded-lg"
            aria-label="Toggle Menu"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              ) : (
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cosmic-950/98 border-b border-radha-gold/30 px-6 py-4 flex flex-col gap-3 backdrop-blur-xl animate-fadeIn">
          <button
            onClick={goHub}
            className="text-left px-4 py-2 rounded-lg text-sm font-mono uppercase tracking-wider text-washi-100 hover:bg-white/10"
          >
            Yugala Studio — Home
          </button>
          {CATEGORIES.map((cat) => (
            <motion.a
              key={cat.slug}
              href={`#/${cat.slug}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-2 rounded-lg text-sm font-mono uppercase tracking-wider transition-colors ${
                route === cat.slug
                  ? 'text-radha-gold bg-radha-gold/10'
                  : 'text-washi-200 hover:bg-white/10'
              }`}
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2.5">
                <CategoryIcon slug={cat.slug} className="w-4 h-4" />
                {cat.name}
              </span>
              {cat.status === 'soon' && (
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-washi-300">
                  Soon
                </span>
              )}
              {cat.status === 'live' && (
                <span className="text-[10px] bg-red-600/90 px-2 py-0.5 rounded text-white">
                  3 books
                </span>
              )}
            </motion.a>
          ))}
        </div>
      )}
    </nav>
  )
}
