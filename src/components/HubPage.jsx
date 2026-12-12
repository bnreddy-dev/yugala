import React from 'react'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../data/categories'

export default function HubPage() {
  const scrollToCategories = () => {
    document
      .getElementById('categories')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Hub hero — studio scope, dark cosmic background (ThreeBackground) */}
      <section className="relative min-h-[78vh] flex flex-col items-center justify-center text-center px-6 sm:px-12 pt-28 pb-14">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full border border-radha-gold/40 bg-cosmic-900/60 text-radha-gold font-mono text-[10px] uppercase tracking-[0.25em] mb-6">
            Yugala Studio
          </span>
          <h1 className="font-cinzel text-5xl sm:text-7xl md:text-8xl font-black tracking-wider text-washi-100 leading-none mb-5 drop-shadow-2xl">
            YUGALA <span className="text-radha-gold">STUDIO</span>
          </h1>
          <p className="text-base sm:text-xl text-washi-200 font-light leading-relaxed mb-8 drop-shadow-lg">
            Comics, books, journals, pre-learning and colouring — one studio
            for stories, learning and creativity.
          </p>
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="h-px w-16 bg-radha-gold/50" />
            <span className="text-radha-gold text-sm">✦</span>
            <span className="h-px w-16 bg-radha-gold/50" />
          </div>
          <button
            type="button"
            onClick={scrollToCategories}
            className="inline-flex items-center gap-2 px-7 py-3 rounded bg-white hover:bg-gray-200 text-black font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(255,255,255,0.35)] transition-all duration-300"
          >
            <span>Explore the categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Category cards */}
      <section
        id="categories"
        className="relative scroll-mt-24 px-6 sm:px-12 md:px-24 pb-24 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            return (
              <a
                key={cat.slug}
                href={`#/${cat.slug}`}
                className={`group relative rounded-xl overflow-hidden border shadow-2xl transition-all duration-300 hover:scale-[1.03] flex flex-col ${cat.cardClasses}`}
              >
                {cat.coverImage ? (
                  <div
                    className="w-full aspect-[4/3] bg-cover bg-top"
                    style={{ backgroundImage: `url(${cat.coverImage})` }}
                  />
                ) : (
                  <div
                    className={`w-full aspect-[4/3] flex items-center justify-center ${cat.iconWrapClasses}`}
                  >
                    <Icon className="w-16 h-16" strokeWidth={1.25} />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <span
                    className={`inline-block self-start px-2.5 py-0.5 rounded font-mono whitespace-nowrap text-[10px] uppercase tracking-wider font-bold mb-2 ${
                      cat.status === 'live'
                        ? 'bg-red-600/90 text-white'
                        : 'bg-black/10 text-current opacity-70'
                    }`}
                  >
                    {cat.statusLabel}
                  </span>
                  <h3
                    className={`font-cinzel font-bold text-xl mb-1 whitespace-nowrap transition-colors ${cat.cardNameClasses}`}
                  >
                    {cat.name}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed font-light mb-4 ${cat.cardBlurbClasses}`}
                  >
                    {cat.tagline}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-80 group-hover:opacity-100 transition-opacity">
                    {cat.status === 'live' ? 'Open category' : 'View category'}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>

        <p className="text-center text-washi-200/85 text-sm font-light mt-10">
          Comics are free to read here. Books, journals, pre-learning and
          colouring titles are coming soon.
        </p>
      </section>
    </>
  )
}
