import { BookOpen, NotebookPen, Shapes, Palette, LibraryBig } from 'lucide-react'

// Category catalogue for the Yugala Studio hub.
// Comics is live (The Kalpa Saga Trilogy). The other four categories are
// honest "Coming soon" shells — no fake books, titles, covers or prices.
// Styling lives here so the hub cards and the category pages share one
// source of truth for each category's colour identity.
export const CATEGORIES = [
  {
    slug: 'comics',
    name: 'Comics',
    tagline: 'Manga & graphic stories in episodic chapters',
    blurb: 'The Kalpa Saga Trilogy — three complete books, free to read.',
    icon: LibraryBig,
    status: 'live',
    statusLabel: '3 books · Free to read',
    coverImage: './reader-book03/pages/00_cover.jpg',
    cardClasses:
      'bg-cosmic-900/80 border-radha-gold/50 text-washi-100 hover:border-radha-gold',
    cardNameClasses: 'text-washi-100 group-hover:text-radha-gold',
    cardBlurbClasses: 'text-washi-300',
    iconWrapClasses: 'bg-cosmic-800 text-radha-gold',
    pageClasses: '',
    soonCopy: '',
  },
  {
    slug: 'books',
    name: 'Books',
    tagline: 'Prose, novels & illustrated storybooks',
    blurb: 'Puzzle books, novels and stories from Yugala Studio.',
    icon: BookOpen,
    status: 'live',
    statusLabel: '1 book · On Amazon',
    books: [
      {
        title: 'Large Print Word Search for Seniors',
        subtitle: '63 relaxing puzzles in large print — easy word games for adults & seniors',
        price: '$9.99',
        cover: './assets/books/word-search-cover.webp',
        amazonUrl: 'https://www.amazon.com/dp/B0HW2JH7XS',
      },
    ],
    coverImage: null,
    cardClasses:
      'bg-[#f7f1e3] border-amber-200 text-[#4a3220] hover:border-amber-400',
    cardNameClasses: 'text-[#4a3220]',
    cardBlurbClasses: 'text-[#6b543a]',
    iconWrapClasses: 'bg-[#efe6cf] text-[#7a5a2e]',
    pageClasses: 'bg-[#f7f1e3] text-[#3d2b1a]',
    pageAccentClasses: 'text-[#8a6a2f] border-[#8a6a2f]/40 bg-[#efe6cf]',
    soonCopy:
      'Novels and stories from Yugala Studio. When a book is ready, you will find it here — our books are published on Amazon.',
  },
  {
    slug: 'journals',
    name: 'Journals',
    tagline: 'Creative journals for writers & thinkers',
    blurb: 'Journals for writers & thinkers.',
    icon: NotebookPen,
    status: 'soon',
    statusLabel: 'Coming soon',
    coverImage: null,
    cardClasses: 'bg-white border-zinc-200 text-zinc-800 hover:border-zinc-400',
    cardNameClasses: 'text-zinc-900',
    cardBlurbClasses: 'text-zinc-500',
    iconWrapClasses: 'bg-zinc-100 text-zinc-600',
    pageClasses: 'bg-zinc-50 text-zinc-800',
    pageAccentClasses: 'text-zinc-600 border-zinc-400/50 bg-white',
    soonCopy:
      'Creative journals for writers & thinkers. The first journals are being planned — check back soon.',
  },
  {
    slug: 'pre-learning',
    name: 'Pre-Learning',
    tagline: 'Early learning activity booklets for kids',
    blurb: 'Early learning activity booklets for kids.',
    icon: Shapes,
    status: 'soon',
    statusLabel: 'Coming soon',
    coverImage: null,
    cardClasses:
      'bg-amber-300 border-amber-400 text-blue-950 hover:border-amber-500',
    cardNameClasses: 'text-blue-950',
    cardBlurbClasses: 'text-blue-900/80',
    iconWrapClasses: 'bg-amber-200 text-blue-800',
    pageClasses: 'bg-amber-300 text-blue-950',
    pageAccentClasses: 'text-blue-800 border-blue-800/40 bg-amber-200',
    soonCopy:
      'Early learning activity booklets for kids. The first booklets are being planned — check back soon.',
  },
  {
    slug: 'colouring',
    name: 'Colouring',
    tagline: 'Printable colouring pages & art activities',
    blurb: 'Colouring books & art activities for kids.',
    icon: Palette,
    status: 'live',
    statusLabel: '1 book · On Amazon',
    books: [
      {
        title: 'Fun Animal Adventures',
        subtitle: 'Coloring book for kids ages 3-6 — cute animal illustrations for toddlers and preschoolers',
        price: '$10.99',
        cover: './assets/books/fun-animal-adventures-cover.webp',
        amazonUrl: 'https://www.amazon.com/dp/B0HW2GMV76',
      },
    ],
    coverImage: null,
    cardClasses:
      'bg-gradient-to-br from-pink-200 via-purple-100 to-sky-200 border-white/70 text-purple-950 hover:border-white',
    cardNameClasses: 'text-purple-950',
    cardBlurbClasses: 'text-purple-900/80',
    iconWrapClasses: 'bg-white/70 text-purple-700',
    pageClasses:
      'bg-gradient-to-br from-pink-200 via-amber-100 to-sky-200 text-purple-950',
    pageAccentClasses: 'text-purple-800 border-purple-700/40 bg-white/70',
    soonCopy:
      'Colouring pages & art activities. The first colouring books are being planned — check back soon.',
  },
]
