import React from 'react'
import { motion } from 'framer-motion'

// Hover can be triggered by the icon itself (default) or inherited from a
// parent motion component (inheritHover) — e.g. a whole nav pill, so the
// icon animates wherever the cursor is inside the pill, not only on the icon.
function HoverShell({ inheritHover = false, children }) {
  return (
    <motion.div
      className="inline-flex items-center justify-center cursor-pointer"
      variants={{ initial: {}, hover: {} }}
      {...(inheritHover ? {} : { whileHover: 'hover', initial: 'initial' })}
    >
      {children}
    </motion.div>
  )
}

// 1. Animated GitHub Icon (itshover.com style: bounce, tilt, & arm wiggle on hover)
export function AnimatedGithub({ className = "w-4 h-4", inheritHover = false, ...props }) {
  return (
    <HoverShell inheritHover={inheritHover}>
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        variants={{
          initial: { rotate: 0, scale: 1 },
          hover: { 
            rotate: [0, -12, 12, -6, 0],
            scale: 1.15,
            transition: { duration: 0.5, ease: "easeInOut" }
          }
        }}
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <motion.path
          d="M9 18c-4.51 2-5-2-7-2"
          variants={{
            initial: { pathLength: 1, opacity: 1 },
            hover: {
              pathLength: [1, 0.4, 1],
              transition: { duration: 0.4, repeat: 1 }
            }
          }}
        />
      </motion.svg>
    </HoverShell>
  )
}

// 2. Animated Arrow Down Icon (itshover.com style: drop, stretch, & spring rebound)
export function AnimatedArrowDown({ className = "w-4 h-4", ...props }) {
  return (
    <motion.div
      className="inline-flex items-center justify-center cursor-pointer"
      whileHover="hover"
      initial="initial"
      {...props}
    >
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        variants={{
          initial: { y: 0 },
          hover: {
            y: [0, 6, -2, 0],
            transition: { duration: 0.6, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }
          }
        }}
      >
        <motion.path
          d="M12 5v14"
          variants={{
            initial: { pathLength: 1 },
            hover: {
              pathLength: [0.2, 1],
              transition: { duration: 0.4 }
            }
          }}
        />
        <motion.path
          d="m19 12-7 7-7-7"
          variants={{
            initial: { y: 0 },
            hover: {
              y: [0, 2, 0],
              transition: { duration: 0.3, repeat: 2 }
            }
          }}
        />
      </motion.svg>
    </motion.div>
  )
}

// 3. Animated Sparkles Icon (itshover.com style: multi-star twinkle & rotational burst)
export function AnimatedSparkles({ className = "w-4 h-4", inheritHover = false, ...props }) {
  return (
    <HoverShell inheritHover={inheritHover}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {/* Main Sparkle */}
        <motion.path
          d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"
          variants={{
            initial: { scale: 1, rotate: 0 },
            hover: {
              scale: [1, 1.25, 0.9, 1.1, 1],
              rotate: [0, 45, 90, 180],
              transition: { duration: 0.7, ease: "easeOut" }
            }
          }}
        />
        {/* Top-Right Mini Star */}
        <motion.path
          d="M5 3v4"
          variants={{
            initial: { opacity: 0.7, scale: 1 },
            hover: {
              opacity: [0.3, 1, 0.5, 1],
              scale: [1, 1.4, 0.8, 1],
              transition: { duration: 0.5, delay: 0.1 }
            }
          }}
        />
        <motion.path
          d="M19 17v4"
          variants={{
            initial: { opacity: 0.7, scale: 1 },
            hover: {
              opacity: [0.3, 1, 0.5, 1],
              scale: [1, 1.4, 0.8, 1],
              transition: { duration: 0.5, delay: 0.2 }
            }
          }}
        />
      </svg>
    </HoverShell>
  )
}

// 4. Animated Layers / Genesis Stack Icon (itshover.com style: layers separate and float)
export function AnimatedLayers({ className = "w-4 h-4", ...props }) {
  return (
    <motion.div
      className="inline-flex items-center justify-center cursor-pointer"
      whileHover="hover"
      initial="initial"
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {/* Top Layer */}
        <motion.path
          d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
          variants={{
            initial: { y: 0 },
            hover: {
              y: -4,
              transition: { type: "spring", stiffness: 400, damping: 15 }
            }
          }}
        />
        {/* Middle Layer */}
        <motion.path
          d="m2 12 8.58 3.91a2 2 0 0 0 1.66 0L22 12"
          variants={{
            initial: { y: 0, opacity: 0.8 },
            hover: {
              y: -1,
              opacity: 1,
              transition: { type: "spring", stiffness: 400, damping: 15, delay: 0.05 }
            }
          }}
        />
        {/* Bottom Layer */}
        <motion.path
          d="m2 17 8.58 3.91a2 2 0 0 0 1.66 0L22 17"
          variants={{
            initial: { y: 0, opacity: 0.6 },
            hover: {
              y: 2,
              opacity: 1,
              transition: { type: "spring", stiffness: 400, damping: 15, delay: 0.1 }
            }
          }}
        />
      </svg>
    </motion.div>
  )
}

// 5. Animated Book Open Icon (Books: pages breathe open on hover)
export function AnimatedBookOpen({ className = "w-4 h-4", inheritHover = false }) {
  return (
    <HoverShell inheritHover={inheritHover}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <motion.path
          d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
          style={{ transformOrigin: 'right center' }}
          variants={{
            initial: { scaleX: 1, y: 0 },
            hover: { scaleX: [1, 0.82, 1], y: [0, -1, 0], transition: { duration: 0.55, ease: 'easeInOut' } },
          }}
        />
        <motion.path
          d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
          style={{ transformOrigin: 'left center' }}
          variants={{
            initial: { scaleX: 1, y: 0 },
            hover: { scaleX: [1, 0.82, 1], y: [0, -1, 0], transition: { duration: 0.55, ease: 'easeInOut', delay: 0.06 } },
          }}
        />
      </svg>
    </HoverShell>
  )
}

// 6. Animated Notebook Pen Icon (Journals: pen writes, lines draw in)
export function AnimatedNotebookPen({ className = "w-4 h-4", inheritHover = false }) {
  return (
    <HoverShell inheritHover={inheritHover}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <motion.path
          d="M8 8h4"
          variants={{
            initial: { pathLength: 1, opacity: 0.55 },
            hover: { pathLength: [0.2, 1], opacity: 1, transition: { duration: 0.4 } },
          }}
        />
        <motion.path
          d="M8 12h3"
          variants={{
            initial: { pathLength: 1, opacity: 0.55 },
            hover: { pathLength: [0.2, 1], opacity: 1, transition: { duration: 0.4, delay: 0.12 } },
          }}
        />
        <motion.path
          d="M18.4 2.6a2.17 2.17 0 0 1 3 3L16 11l-4 1 1-4Z"
          style={{ transformOrigin: 'center' }}
          variants={{
            initial: { x: 0, y: 0, rotate: 0 },
            hover: {
              x: [0, -1.5, 0.5, 0],
              y: [0, 1.5, 2.5, 0],
              rotate: [0, -8, 4, 0],
              transition: { duration: 0.6, ease: 'easeInOut' },
            },
          }}
        />
      </svg>
    </HoverShell>
  )
}

// 7. Animated Shapes Icon (Pre-Learning: triangle hops, square slides, circle pops)
export function AnimatedShapes({ className = "w-4 h-4", inheritHover = false }) {
  return (
    <HoverShell inheritHover={inheritHover}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <motion.path
          d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"
          style={{ transformOrigin: 'center' }}
          variants={{
            initial: { y: 0, rotate: 0 },
            hover: { y: [0, -2.5, 0], rotate: [0, -6, 0], transition: { duration: 0.5, ease: 'easeOut' } },
          }}
        />
        <motion.rect
          x="3" y="14" width="7" height="7" rx="1"
          style={{ transformOrigin: 'center' }}
          variants={{
            initial: { x: 0, rotate: 0 },
            hover: { x: [0, 1.5, 0], rotate: [0, 10, 0], transition: { duration: 0.5, ease: 'easeOut', delay: 0.07 } },
          }}
        />
        <motion.circle
          cx="17.5" cy="17.5" r="3.5"
          style={{ transformOrigin: 'center' }}
          variants={{
            initial: { scale: 1 },
            hover: { scale: [1, 1.3, 0.92, 1], transition: { duration: 0.55, ease: 'easeOut', delay: 0.14 } },
          }}
        />
      </svg>
    </HoverShell>
  )
}

// 8. Animated Palette Icon (Colouring: palette tilts, colour dots pop)
export function AnimatedPalette({ className = "w-4 h-4", inheritHover = false }) {
  const dots = [
    { cx: 13.5, cy: 6.5 },
    { cx: 17.5, cy: 10.5 },
    { cx: 8.5, cy: 7.5 },
    { cx: 6.5, cy: 12.5 },
  ]
  return (
    <HoverShell inheritHover={inheritHover}>
      <motion.svg
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}
        style={{ transformOrigin: 'center' }}
        variants={{
          initial: { rotate: 0 },
          hover: { rotate: [0, -7, 5, 0], transition: { duration: 0.6, ease: 'easeInOut' } },
        }}
      >
        {dots.map((d, i) => (
          <motion.circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r="0.5"
            fill="currentColor"
            style={{ transformOrigin: 'center' }}
            variants={{
              initial: { scale: 1, opacity: 0.85 },
              hover: {
                scale: [1, 2.1, 1.25],
                opacity: 1,
                transition: { duration: 0.45, delay: i * 0.08, ease: 'easeOut' },
              },
            }}
          />
        ))}
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </motion.svg>
    </HoverShell>
  )
}
