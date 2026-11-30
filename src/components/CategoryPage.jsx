import React from 'react'
import { ArrowLeft } from 'lucide-react'

// Honest "Coming soon" shell for a not-yet-live category.
// No fake books, titles, covers or prices — only what the category is
// and that its first titles are being planned.
export default function CategoryPage({ category }) {
  const Icon = category.icon

  return (
    <section
      className={`relative min-h-screen flex flex-col items-center justify-center text-center px-6 sm:px-12 md:px-24 pt-28 pb-20 ${category.pageClasses}`}
    >
      <div className="max-w-2xl mx-auto">
        <span
          className={`inline-block px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.25em] font-bold mb-6 ${category.pageAccentClasses}`}
        >
          Coming soon
        </span>
        <div
          className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 border ${category.pageAccentClasses}`}
        >
          <Icon className="w-10 h-10" strokeWidth={1.25} />
        </div>
        <h1 className="font-cinzel text-4xl sm:text-6xl font-black tracking-wider leading-none mb-4">
          {category.name}
        </h1>
        <p className="text-base sm:text-lg font-light leading-relaxed mb-4 opacity-90">
          {category.blurb}
        </p>
        <p className="text-sm sm:text-base font-light leading-relaxed mb-10 opacity-75">
          {category.soonCopy}
        </p>
        <a
          href="#/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded bg-black/80 hover:bg-black text-white font-bold uppercase tracking-widest text-xs transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all categories</span>
        </a>
      </div>
    </section>
  )
}
