import React from 'react'

// Animated category illustrations for the hub cards. Each category gets its
// own living mini-scene (pure SVG + CSS motion, no images except the real
// comics cover inside its panel) so the cards feel crafted, not static.

function ComicsArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="halftone" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.4" fill="#ffd166" opacity="0.35" />
        </pattern>
        <linearGradient id="comicsBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b0b38" />
          <stop offset="1" stopColor="#3b0764" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#comicsBg)" />
      <rect width="400" height="300" fill="url(#halftone)" />
      {/* action lines */}
      <g stroke="#ffd166" strokeWidth="3" strokeLinecap="round" opacity="0.7" className="art-pulse-soft">
        <line x1="18" y1="52" x2="74" y2="72" />
        <line x1="14" y1="96" x2="66" y2="104" />
        <line x1="382" y1="52" x2="326" y2="72" />
        <line x1="386" y1="96" x2="334" y2="104" />
      </g>
      {/* side panels */}
      <g className="art-float" style={{ animationDelay: '-1.2s' }}>
        <rect x="34" y="86" width="92" height="128" rx="8" fill="#12062b" stroke="#ffd166" strokeWidth="4" transform="rotate(-7 80 150)" />
        <circle cx="80" cy="132" r="24" fill="#e63946" transform="rotate(-7 80 150)" />
        <path d="M52 196 L80 158 L108 196 Z" fill="#00f0ff" opacity="0.85" transform="rotate(-7 80 150)" />
      </g>
      <g className="art-float" style={{ animationDelay: '-2.4s' }}>
        <rect x="274" y="86" width="92" height="128" rx="8" fill="#12062b" stroke="#ffd166" strokeWidth="4" transform="rotate(7 320 150)" />
        <path d="M320 108 l9 20 22 3 -16 15 4 22 -19 -11 -19 11 4 -22 -16 -15 22 -3 Z" fill="#ffd166" transform="rotate(7 320 150)" />
        <rect x="292" y="182" width="56" height="8" rx="4" fill="#f4f1de" opacity="0.8" transform="rotate(7 320 150)" />
        <rect x="300" y="198" width="40" height="8" rx="4" fill="#f4f1de" opacity="0.55" transform="rotate(7 320 150)" />
      </g>
      {/* centre panel: the real Book 03 cover */}
      <g className="art-bob">
        <rect x="138" y="34" width="124" height="196" rx="8" fill="#05091a" stroke="#ffd166" strokeWidth="5" />
        <image href="./reader-book03/pages/00_cover.jpg" x="144" y="40" width="112" height="184" preserveAspectRatio="xMidYMid slice" />
      </g>
      {/* speech bubble */}
      <g className="art-bob" style={{ animationDelay: '-0.8s' }}>
        <ellipse cx="316" cy="52" rx="46" ry="26" fill="#ffffff" />
        <path d="M292 70 L282 92 L308 74 Z" fill="#ffffff" />
        <text x="316" y="60" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="900" fontSize="19" fill="#1b0b38">EPIC!</text>
      </g>
      {/* star burst */}
      <g className="art-spin-slow" style={{ transformOrigin: '62px 248px' }}>
        <path d="M62 216 l7 20 20 -8 -13 17 18 12 -21 3 6 20 -17 -13 -17 13 6 -20 -21 -3 18 -12 -13 -17 20 8 Z" fill="#e63946" stroke="#ffd166" strokeWidth="3" />
      </g>
    </svg>
  )
}

function BooksArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="booksBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d2b2e" />
          <stop offset="1" stopColor="#071a1c" />
        </linearGradient>
        <linearGradient id="coverGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a1c2e" />
          <stop offset="0.12" stopColor="#6d1420" />
          <stop offset="1" stopColor="#57101b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#booksBg)" />
      <rect x="14" y="14" width="372" height="272" fill="none" stroke="#d4a017" strokeWidth="2" opacity="0.35" />
      {/* gold dust rising from the pages */}
      <g fill="#ffd166">
        <circle className="art-rise" cx="168" cy="120" r="4" />
        <circle className="art-rise" style={{ animationDelay: '-1.4s' }} cx="226" cy="104" r="5" />
        <path className="art-rise" style={{ animationDelay: '-2.4s' }} d="M262 132 l3.5 9 9 1 -7 6 2 9 -7.5 -5 -7.5 5 2 -9 -7 -6 9 -1 Z" />
        <circle className="art-rise" style={{ animationDelay: '-3.2s' }} cx="138" cy="152" r="3.5" />
        <circle className="art-rise" style={{ animationDelay: '-0.7s' }} cx="292" cy="168" r="3.5" />
      </g>
      {/* book stack the hero book rests on */}
      <g>
        <rect x="104" y="252" width="192" height="26" rx="5" fill="#14424a" stroke="#d4a017" strokeWidth="2.5" />
        <rect x="104" y="252" width="20" height="26" fill="#0d2b2e" />
        <rect x="118" y="228" width="164" height="24" rx="5" fill="#7c4a12" stroke="#d4a017" strokeWidth="2.5" />
        <rect x="118" y="228" width="18" height="24" fill="#5d370d" />
        <g stroke="#f7f1e3" strokeWidth="3" opacity="0.75">
          <line x1="150" y1="240" x2="262" y2="240" />
          <line x1="140" y1="265" x2="276" y2="265" />
        </g>
      </g>
      {/* hero hardcover */}
      <g className="art-bob" style={{ animationDelay: '-1s' }}>
        {/* page block */}
        <rect x="152" y="52" width="116" height="182" rx="4" fill="#f7f1e3" />
        <g stroke="#d8c49a" strokeWidth="3">
          <line x1="262" y1="60" x2="262" y2="226" />
          <line x1="256" y1="60" x2="256" y2="226" />
        </g>
        {/* first page under the cover, with real text lines */}
        <rect x="152" y="52" width="104" height="182" fill="#fffdf6" />
        <g stroke="#b09a6d" strokeWidth="4" strokeLinecap="round">
          <line x1="168" y1="86" x2="240" y2="86" />
          <line x1="168" y1="106" x2="240" y2="106" />
          <line x1="168" y1="126" x2="228" y2="126" />
          <line x1="168" y1="154" x2="240" y2="154" />
          <line x1="168" y1="174" x2="240" y2="174" />
          <line x1="168" y1="194" x2="220" y2="194" />
        </g>
        {/* flipping pages */}
        <path className="art-page-flip" d="M152 52 L256 62 L256 224 L152 234 Z" fill="#fdf6e0" opacity="0.95" />
        <path className="art-page-flip" style={{ animationDelay: '-1.1s' }} d="M152 52 L256 62 L256 224 L152 234 Z" fill="#f7ecd2" opacity="0.9" />
        <path className="art-page-flip" style={{ animationDelay: '-2.2s' }} d="M152 52 L256 62 L256 224 L152 234 Z" fill="#fdf6e0" opacity="0.85" />
        {/* front cover, opening from the spine */}
        <g className="art-cover-open">
          <rect x="140" y="44" width="122" height="198" rx="6" fill="url(#coverGrad)" stroke="#d4a017" strokeWidth="3" />
          <rect x="152" y="56" width="98" height="174" fill="none" stroke="#ffd166" strokeWidth="2.5" />
          <circle cx="201" cy="112" r="27" fill="none" stroke="#ffd166" strokeWidth="3" />
          <path d="M201 94 l5.5 12 13 1.5 -9.5 9 2.5 13 -11.5 -6.5 -11.5 6.5 2.5 -13 -9.5 -9 13 -1.5 Z" fill="#ffd166" />
          <g fill="#f7f1e3">
            <rect x="172" y="158" width="58" height="7" rx="3.5" />
            <rect x="182" y="174" width="38" height="7" rx="3.5" opacity="0.75" />
          </g>
          <rect x="186" y="204" width="30" height="5" rx="2.5" fill="#ffd166" opacity="0.85" />
        </g>
        {/* spine with gold bands */}
        <rect x="132" y="44" width="16" height="198" rx="5" fill="#4a0d16" stroke="#d4a017" strokeWidth="2.5" />
        <g stroke="#ffd166" strokeWidth="3">
          <line x1="134" y1="78" x2="146" y2="78" />
          <line x1="134" y1="96" x2="146" y2="96" />
          <line x1="134" y1="196" x2="146" y2="196" />
          <line x1="134" y1="214" x2="146" y2="214" />
        </g>
        {/* bookmark ribbon */}
        <path className="art-sway" style={{ transformOrigin: '238px 232px' }} d="M231 226 h14 v44 l-7 -9 -7 9 Z" fill="#b91c1c" />
      </g>
    </svg>
  )
}

function JournalsArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="journalsBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset="1" stopColor="#e4e4e7" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#journalsBg)" />
      {/* notebook */}
      <g className="art-bob">
        <rect x="104" y="34" width="192" height="238" rx="12" fill="#ffffff" stroke="#a1a1aa" strokeWidth="4" />
        {/* washi tape */}
        <rect x="238" y="22" width="76" height="26" rx="4" fill="#f9a8d4" opacity="0.75" transform="rotate(14 276 35)" />
        <rect x="86" y="238" width="70" height="24" rx="4" fill="#93c5fd" opacity="0.7" transform="rotate(-12 121 250)" />
        {/* ruled lines */}
        <g stroke="#d4d4d8" strokeWidth="4" strokeLinecap="round">
          <line x1="140" y1="92" x2="264" y2="92" />
          <line x1="140" y1="128" x2="264" y2="128" />
          <line x1="140" y1="164" x2="264" y2="164" />
          <line x1="140" y1="200" x2="264" y2="200" />
          <line x1="140" y1="236" x2="224" y2="236" />
        </g>
        {/* spiral rings */}
        <g fill="none" stroke="#71717a" strokeWidth="5">
          <circle cx="104" cy="70" r="9" /><circle cx="104" cy="112" r="9" />
          <circle cx="104" cy="154" r="9" /><circle cx="104" cy="196" r="9" />
          <circle cx="104" cy="238" r="9" />
        </g>
        {/* handwriting drawing itself */}
        <path className="art-draw" d="M142 86 q10 -16 18 0 q8 14 16 0 q10 -18 18 -2 q8 12 18 0 q12 -14 20 -2 q10 10 24 0" fill="none" stroke="#27272a" strokeWidth="5" strokeLinecap="round" />
        <path className="art-draw" style={{ animationDelay: '1.2s' }} d="M142 122 q12 -14 20 0 q8 12 18 0 q10 -16 18 -2 q10 12 22 0 q12 -10 26 -2" fill="none" stroke="#52525b" strokeWidth="5" strokeLinecap="round" />
        {/* heart doodle */}
        <path className="art-pulse-soft" d="M246 226 c-14 -16 -38 -2 -26 16 c6 9 16 14 26 22 c10 -8 20 -13 26 -22 c12 -18 -12 -32 -26 -16 Z" fill="#e63946" />
      </g>
      {/* pen */}
      <g className="art-float" style={{ animationDelay: '-0.6s' }}>
        <g transform="rotate(38 322 190)">
          <rect x="310" y="96" width="24" height="128" rx="10" fill="#27272a" />
          <rect x="310" y="96" width="24" height="26" rx="10" fill="#d4a017" />
          <path d="M310 224 L322 262 L334 224 Z" fill="#d4a017" />
          <circle cx="322" cy="238" r="4" fill="#27272a" />
        </g>
      </g>
      {/* sparkles */}
      <g fill="#d4a017">
        <path className="art-pulse-soft" d="M64 70 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z" />
        <path className="art-pulse-soft" style={{ animationDelay: '-1.4s' }} d="M344 262 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z" />
      </g>
    </svg>
  )
}

function PreLearningArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="preBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#preBg)" />
      {/* rainbow */}
      <g fill="none" strokeLinecap="round" className="art-pulse-soft">
        <path d="M70 196 a130 130 0 0 1 260 0" stroke="#ef4444" strokeWidth="17" />
        <path d="M92 196 a108 108 0 0 1 216 0" stroke="#f97316" strokeWidth="17" />
        <path d="M114 196 a86 86 0 0 1 172 0" stroke="#facc15" strokeWidth="17" />
        <path d="M136 196 a64 64 0 0 1 128 0" stroke="#22c55e" strokeWidth="17" />
        <path d="M158 196 a42 42 0 0 1 84 0" stroke="#3b82f6" strokeWidth="17" />
      </g>
      {/* sun */}
      <g className="art-spin-slow" style={{ transformOrigin: '66px 58px' }} stroke="#ea580c" strokeWidth="6" strokeLinecap="round">
        <line x1="66" y1="14" x2="66" y2="28" /><line x1="66" y1="88" x2="66" y2="102" />
        <line x1="22" y1="58" x2="36" y2="58" /><line x1="96" y1="58" x2="110" y2="58" />
        <line x1="35" y1="27" x2="45" y2="37" /><line x1="87" y1="79" x2="97" y2="89" />
        <line x1="97" y1="27" x2="87" y2="37" /><line x1="45" y1="79" x2="35" y2="89" />
      </g>
      <circle cx="66" cy="58" r="24" fill="#fde047" stroke="#ea580c" strokeWidth="5" />
      <circle cx="58" cy="54" r="3.4" fill="#92400e" />
      <circle cx="74" cy="54" r="3.4" fill="#92400e" />
      <path d="M56 64 q10 8 20 0" fill="none" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      {/* clouds */}
      <g fill="#ffffff" className="art-float">
        <ellipse cx="316" cy="64" rx="42" ry="20" />
        <ellipse cx="292" cy="74" rx="30" ry="16" />
        <ellipse cx="342" cy="74" rx="30" ry="16" />
      </g>
      {/* ABC blocks */}
      <g fontFamily="Cinzel, serif" fontWeight="900" fontSize="44" textAnchor="middle">
        <g className="art-bounce" style={{ animationDelay: '0s' }}>
          <rect x="72" y="208" width="72" height="72" rx="12" fill="#2563eb" stroke="#ffffff" strokeWidth="5" />
          <text x="108" y="258" fill="#ffffff">A</text>
        </g>
        <g className="art-bounce" style={{ animationDelay: '-0.45s' }}>
          <rect x="164" y="196" width="72" height="72" rx="12" fill="#dc2626" stroke="#ffffff" strokeWidth="5" />
          <text x="200" y="246" fill="#ffffff">B</text>
        </g>
        <g className="art-bounce" style={{ animationDelay: '-0.9s' }}>
          <rect x="256" y="208" width="72" height="72" rx="12" fill="#16a34a" stroke="#ffffff" strokeWidth="5" />
          <text x="292" y="258" fill="#ffffff">C</text>
        </g>
      </g>
      {/* floating shapes */}
      <circle className="art-float" cx="352" cy="150" r="13" fill="#7e22ce" />
      <path className="art-float" style={{ animationDelay: '-1.8s' }} d="M48 150 l14 24 h-28 Z" fill="#db2777" />
    </svg>
  )
}

function ColouringArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="colourBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbcfe8" />
          <stop offset="0.55" stopColor="#e9d5ff" />
          <stop offset="1" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#colourBg)" />
      {/* rainbow stroke drawing itself */}
      <g fill="none" strokeLinecap="round">
        <path className="art-draw-loop" d="M36 252 C120 120 280 120 364 252" stroke="#ef4444" strokeWidth="13" />
        <path className="art-draw-loop" style={{ animationDelay: '0.25s' }} d="M52 262 C128 146 272 146 348 262" stroke="#f59e0b" strokeWidth="13" />
        <path className="art-draw-loop" style={{ animationDelay: '0.5s' }} d="M68 272 C136 172 264 172 332 272" stroke="#22c55e" strokeWidth="13" />
      </g>
      {/* palette */}
      <g className="art-bob">
        <path d="M200 62 c62 0 108 40 108 90 c0 34 -26 50 -52 50 c-16 0 -22 8 -22 20 c0 14 -10 24 -28 24 c-52 0 -94 -42 -94 -94 c0 -50 40 -90 88 -90 Z" fill="#fff7ed" stroke="#7e22ce" strokeWidth="5" />
        <circle cx="206" cy="196" r="17" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="4" />
        <g>
          <circle className="art-pulse-soft" cx="152" cy="112" r="21" fill="#ef4444" />
          <circle className="art-pulse-soft" style={{ animationDelay: '-0.5s' }} cx="206" cy="94" r="21" fill="#f59e0b" />
          <circle className="art-pulse-soft" style={{ animationDelay: '-1s' }} cx="258" cy="112" r="21" fill="#22c55e" />
          <circle className="art-pulse-soft" style={{ animationDelay: '-1.5s' }} cx="276" cy="160" r="21" fill="#3b82f6" />
          <circle className="art-pulse-soft" style={{ animationDelay: '-2s' }} cx="146" cy="164" r="21" fill="#ec4899" />
        </g>
        <g fill="#ffffff" opacity="0.65">
          <circle cx="145" cy="105" r="6" /><circle cx="199" cy="87" r="6" />
          <circle cx="251" cy="105" r="6" /><circle cx="269" cy="153" r="6" />
          <circle cx="139" cy="157" r="6" />
        </g>
      </g>
      {/* crayons */}
      <g className="art-float" style={{ animationDelay: '-0.7s' }}>
        <g transform="rotate(-24 66 120)">
          <rect x="54" y="86" width="24" height="86" rx="6" fill="#dc2626" />
          <path d="M54 86 L66 52 L78 86 Z" fill="#fca5a5" />
          <path d="M61 68 L66 52 L71 68 Z" fill="#dc2626" />
          <rect x="54" y="104" width="24" height="14" fill="#991b1b" />
        </g>
      </g>
      <g className="art-float" style={{ animationDelay: '-1.9s' }}>
        <g transform="rotate(24 334 120)">
          <rect x="322" y="86" width="24" height="86" rx="6" fill="#2563eb" />
          <path d="M322 86 L334 52 L346 86 Z" fill="#93c5fd" />
          <path d="M329 68 L334 52 L339 68 Z" fill="#2563eb" />
          <rect x="322" y="104" width="24" height="14" fill="#1e40af" />
        </g>
      </g>
      {/* paint splashes */}
      <g>
        <circle className="art-pulse-soft" cx="52" cy="238" r="10" fill="#a855f7" />
        <circle className="art-pulse-soft" style={{ animationDelay: '-0.9s' }} cx="352" cy="232" r="12" fill="#06b6d4" />
        <circle className="art-pulse-soft" style={{ animationDelay: '-1.7s' }} cx="330" cy="40" r="8" fill="#ec4899" />
      </g>
    </svg>
  )
}

const ART = {
  comics: ComicsArt,
  books: BooksArt,
  journals: JournalsArt,
  'pre-learning': PreLearningArt,
  colouring: ColouringArt,
}

export default function CategoryArt({ slug }) {
  const Art = ART[slug] || BooksArt
  return (
    <div className="w-full aspect-[4/3] overflow-hidden transition-transform duration-500 group-hover:scale-[1.06]">
      <Art />
    </div>
  )
}
