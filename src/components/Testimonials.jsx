import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const reviews = [
  {
    id: 1,
    name: 'Sophia L.',
    role: 'Food writer, The Morning Brief',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop&face',
    rating: 5,
    text: 'I\'ve visited coffee shops across three continents, and Brewed is genuinely one of the most special. The flat white is as close to Melbourne perfection as I\'ve found in this city. The space breathes, the light is right, and the coffee — truly exceptional.',
  },
  {
    id: 2,
    name: 'Marcus J.',
    role: 'Architect & regular',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&auto=format&fit=crop&face',
    rating: 5,
    text: 'My morning ritual starts here. The team knows my order before I say it. The Ethiopian single origin is something I look forward to every day. What strikes me most is the consistency — it\'s never disappointing.',
  },
  {
    id: 3,
    name: 'Elena R.',
    role: 'Photographer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&auto=format&fit=crop&face',
    rating: 5,
    text: 'Every time I come with my camera, I end up staying three hours. The atmosphere is unmatched — warm, quiet, beautifully lit. And the seasonal latte? Life-changing doesn\'t cover it. My clients always ask where I work from.',
  },
  {
    id: 4,
    name: 'David K.',
    role: 'Tech lead, remote',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80&auto=format&fit=crop&face',
    rating: 5,
    text: 'I\'ve tried every café within a mile for remote work. This is the only one I keep returning to. The WiFi is fast, the staff leave you alone when you need focus, and the cold brew keeps me going through long calls.',
  },
]

function StarIcon({ filled }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill={filled ? 'var(--gold)' : 'transparent'}
        stroke={filled ? 'var(--gold)' : 'var(--beige-mid)'}
        strokeWidth="1.5"
      />
    </svg>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const { ref, isInView } = useScrollAnimation()

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(c => (c + 1) % reviews.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent(c => (c - 1 + reviews.length) % reviews.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const variants = {
    enter: dir => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: dir => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  }

  return (
    <section id="testimonials" style={{
      padding: 'clamp(80px,10vw,140px) 0',
      background: 'var(--brown-950)',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '56px' }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}
          >
            Voices
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 600,
              color: '#fff',
            }}
          >
            What our guests say
          </motion.h2>
        </div>

        {/* Carousel */}
        <div style={{ position: 'relative', minHeight: '320px' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '24px',
                padding: 'clamp(28px,4vw,48px)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} filled={i < reviews[current].rating} />
                ))}
              </div>

              {/* Quote */}
              <p style={{
                color: 'rgba(255,255,255,0.82)',
                fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
                lineHeight: 1.75,
                fontStyle: 'italic',
                fontFamily: 'var(--font-display)',
                marginBottom: '32px',
              }}>
                "{reviews[current].text}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img
                  src={reviews[current].avatar}
                  alt={reviews[current].name}
                  loading="lazy"
                  style={{
                    width: '48px', height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--gold)',
                  }}
                />
                <div>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>
                    {reviews[current].name}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>
                    {reviews[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginTop: '36px' }}>
          <motion.button
            onClick={prev}
            aria-label="Previous review"
            style={{
              width: '44px', height: '44px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            whileHover={{ background: 'rgba(251,191,36,0.2)', borderColor: 'var(--gold)' }}
            whileTap={{ scale: 0.93 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </motion.button>

          <div style={{ display: 'flex', gap: '8px' }}>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                aria-label={`Go to review ${i + 1}`}
                style={{
                  width: i === current ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i === current ? 'var(--gold)' : 'rgba(255,255,255,0.25)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 300ms ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            aria-label="Next review"
            style={{
              width: '44px', height: '44px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            whileHover={{ background: 'rgba(251,191,36,0.2)', borderColor: 'var(--gold)' }}
            whileTap={{ scale: 0.93 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
