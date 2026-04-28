import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const stats = [
  { value: '5+', label: 'Years of craft' },
  { value: '12', label: 'Single origins' },
  { value: '38k', label: 'Cups served' },
  { value: '4.9', label: 'Rating' },
]

export default function About() {
  const imgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  const { ref: textRef, isInView } = useScrollAnimation()

  return (
    <section id="about" style={{ padding: 'clamp(80px,10vw,140px) 0', background: '#fff', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'center',
        }}>
          {/* Image block */}
          <div ref={imgRef} style={{ position: 'relative' }}>
            {/* Main image */}
            <motion.div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                aspectRatio: '4/5',
                boxShadow: 'var(--shadow-warm-xl)',
              }}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=85&auto=format&fit=crop"
                alt="Barista at work"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', y: imgY }}
              />
            </motion.div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              style={{
                position: 'absolute',
                bottom: '-24px',
                right: '-24px',
                background: 'linear-gradient(135deg, var(--brown-700) 0%, var(--brown-950) 100%)',
                borderRadius: '20px',
                padding: '24px 28px',
                boxShadow: '0 16px 48px rgba(28,10,0,0.45)',
                minWidth: '180px',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: 'var(--gold)',
                lineHeight: 1,
                marginBottom: '6px',
              }}>38k+</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', fontWeight: 400 }}>
                Cups crafted<br />with love
              </div>
            </motion.div>

            {/* Second small image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.6 }}
              style={{
                position: 'absolute',
                top: '40px',
                right: '-32px',
                width: '140px',
                height: '180px',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-warm-lg)',
                border: '4px solid #fff',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400&q=80&auto=format&fit=crop"
                alt="Coffee beans"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </motion.div>
          </div>

          {/* Text block */}
          <div ref={textRef}>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{
                color: 'var(--brown-500)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              Our story
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: 600,
                color: 'var(--brown-800)',
                lineHeight: 1.15,
                marginBottom: '24px',
              }}
            >
              Rooted in ritual,<br />
              <em style={{ color: 'var(--brown-600)', fontStyle: 'italic' }}>brewed with purpose</em>
            </motion.h2>

            {[
              'We opened our doors in 2019 with a single belief: that great coffee is an act of care. Not just in the brewing, but in how we source, roast, and serve every single bean.',
              'Our relationships with farmers in Ethiopia, Colombia, and Guatemala aren\'t just business — they\'re the foundation of every cup we make. We visit farms. We know names. We pay well.',
              'Come in for the coffee. Stay for the warmth.',
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                style={{
                  color: 'var(--brown-600)',
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  marginBottom: i < 2 ? '18px' : '36px',
                  fontWeight: i === 2 ? 500 : 400,
                  fontStyle: i === 2 ? 'italic' : 'normal',
                }}
              >
                {text}
              </motion.p>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.55 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '20px',
                paddingTop: '8px',
              }}
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--cream-warm)',
                    borderRadius: '16px',
                    padding: '20px 22px',
                    border: '1px solid var(--beige-mid)',
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--brown-700)',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{ color: 'var(--brown-500)', fontSize: '0.825rem', fontWeight: 400 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
