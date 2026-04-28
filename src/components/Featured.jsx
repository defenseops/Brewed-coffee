import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const products = [
  {
    id: 1,
    name: 'Ethiopian Yirgacheffe',
    subtitle: 'Single Origin · Light Roast',
    price: '$18.00 / 250g',
    desc: 'Bright florals, jasmine, bergamot and stone fruit. A naturally processed gem from the birthplace of coffee.',
    img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=700&q=85&auto=format&fit=crop',
    badge: 'New',
    badgeColor: '#065F46',
  },
  {
    id: 2,
    name: 'Colombian Huila',
    subtitle: 'Single Origin · Medium Roast',
    price: '$16.00 / 250g',
    desc: 'Dark chocolate, caramel, and red apple. Full-bodied sweetness from high-altitude farms in Huila.',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&q=85&auto=format&fit=crop',
    badge: 'Bestseller',
    badgeColor: '#78350F',
  },
  {
    id: 3,
    name: 'Brewing Kit Pro',
    subtitle: 'Aeropress + Hand Grinder',
    price: '$89.00',
    desc: 'Everything you need to brew café-quality coffee at home. Our most recommended starter kit.',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=85&auto=format&fit=crop',
    badge: 'Kit',
    badgeColor: '#4C1D95',
  },
]

function FeaturedCard({ product, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'var(--brown-950)',
        boxShadow: hovered
          ? '0 24px 64px rgba(28,10,0,0.55), inset 0 0 0 1px rgba(251,191,36,0.2)'
          : '0 4px 24px rgba(28,10,0,0.25)',
        transition: 'box-shadow 350ms ease',
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      {/* Image */}
      <div style={{ height: '260px', overflow: 'hidden', position: 'relative' }}>
        <motion.img
          src={product.img}
          alt={product.name}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, transparent 30%, rgba(28,10,0,0.8) 100%)',
        }} />
        <span style={{
          position: 'absolute', top: '16px', left: '16px',
          background: product.badgeColor,
          color: '#fff',
          fontSize: '0.7rem', fontWeight: 600,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          padding: '5px 12px', borderRadius: '100px',
        }}>
          {product.badge}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: '24px 26px 28px' }}>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
          {product.subtitle}
        </p>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.3rem',
          fontWeight: 600,
          color: '#fff',
          marginBottom: '10px',
          lineHeight: 1.2,
        }}>
          {product.name}
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '22px' }}>
          {product.desc}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.3rem', fontWeight: 600,
            color: 'var(--gold)',
          }}>
            {product.price}
          </span>
          <motion.button
            style={{
              background: hovered
                ? 'linear-gradient(135deg, var(--gold) 0%, #D97706 100%)'
                : 'rgba(255,255,255,0.1)',
              color: hovered ? '#1C0A00' : '#fff',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 22px',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 250ms ease',
            }}
            whileTap={{ scale: 0.96 }}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Featured() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section style={{
      padding: 'clamp(80px,10vw,140px) 0',
      background: 'linear-gradient(180deg, var(--cream-warm) 0%, var(--brown-950) 30%)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '56px' }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{
              color: 'var(--gold)',
              fontSize: '0.8rem', fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Shop
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '16px',
            }}
          >
            Featured Products
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto' }}
          >
            Bring the Brewed experience home with our curated beans and brew kits.
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,320px),1fr))',
          gap: '28px',
        }}>
          {products.map((p, i) => <FeaturedCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
