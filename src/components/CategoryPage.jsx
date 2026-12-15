import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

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
          {category.books ? 'Now on Amazon' : 'Coming soon'}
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
        {!category.books && (
          <p className="text-sm sm:text-base font-light leading-relaxed mb-10 opacity-75">
            {category.soonCopy}
          </p>
        )}
        {category.books && (
          <div className="flex flex-wrap items-stretch justify-center gap-6 mb-12">
            {category.books.map((book) => (
              <article
                key={book.amazonUrl}
                className="w-72 rounded-2xl bg-white/85 text-left shadow-xl overflow-hidden flex flex-col"
              >
                <img
                  src={book.cover}
                  alt={`${book.title} cover`}
                  className="w-full aspect-[3/4] object-cover"
                  loading="lazy"
                />
                <div className="p-5 flex flex-col grow">
                  <h2 className="font-cinzel font-bold text-lg leading-snug text-zinc-900 mb-1">
                    {book.title}
                  </h2>
                  <p className="text-sm font-light leading-relaxed text-zinc-600 mb-4 grow">
                    {book.subtitle}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-900">{book.price}</span>
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-black/85 hover:bg-black text-white font-bold uppercase tracking-widest text-[11px] transition-all duration-300"
                    >
                      Buy on Amazon
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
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
