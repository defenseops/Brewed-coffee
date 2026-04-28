import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: '600px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background image with parallax */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-10%',
          y,
          scale,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1800&q=85&auto=format&fit=crop"
          alt="Barista crafting espresso"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="eager"
        />
      </motion.div>

      {/* Multi-layer cinematic overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(28,10,0,0.3) 0%, rgba(28,10,0,0.55) 40%, rgba(28,10,0,0.75) 75%, rgba(28,10,0,0.9) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 60%, rgba(120,53,15,0.25) 0%, transparent 70%)',
      }} />

      {/* Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: '860px',
          opacity,
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(251,191,36,0.15)',
            border: '1px solid rgba(251,191,36,0.35)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '28px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--gold)', display: 'inline-block',
            boxShadow: '0 0 8px var(--gold)',
          }} />
          <span style={{
            color: 'var(--gold-light)',
            fontSize: '0.8rem',
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            Specialty Coffee · Est. 2019
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 8vw, 6rem)',
            fontWeight: 600,
            color: '#fff',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}
        >
          Every cup tells<br />
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>a story.</em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            color: 'rgba(255,255,255,0.72)',
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            fontWeight: 300,
            maxWidth: '520px',
            margin: '0 auto 40px',
            lineHeight: 1.65,
          }}
        >
          Handcrafted with single-origin beans, slow-brewed with intention.
          A sanctuary for those who appreciate the art of coffee.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#menu"
            style={{
              background: 'linear-gradient(135deg, var(--gold) 0%, #D97706 100%)',
              color: '#1C0A00',
              padding: '16px 36px',
              borderRadius: '14px',
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '0.01em',
              cursor: 'pointer',
              display: 'inline-block',
              boxShadow: '0 4px 24px rgba(251,191,36,0.35)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 32px rgba(251,191,36,0.5)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            Explore Menu
          </motion.a>
          <motion.a
            href="#booking"
            style={{
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              padding: '16px 36px',
              borderRadius: '14px',
              fontSize: '1rem',
              fontWeight: 500,
              letterSpacing: '0.01em',
              cursor: 'pointer',
              display: 'inline-block',
              border: '1px solid rgba(255,255,255,0.25)',
              backdropFilter: 'blur(12px)',
            }}
            whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.18)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            Book a Table
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 2,
        }}
      >
        <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          style={{
            width: '24px', height: '38px',
            border: '1.5px solid rgba(255,255,255,0.3)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '5px',
          }}
        >
          <motion.div
            style={{
              width: '4px', height: '8px',
              background: 'rgba(255,255,255,0.6)',
              borderRadius: '2px',
            }}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
