import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const categories = ['All', 'Espresso', 'Milk Drinks', 'Cold Brew', 'Seasonal']

const items = [
  {
    id: 1, category: 'Espresso',
    name: 'Single Origin Espresso', price: '$4.50',
    desc: 'Ethiopian Yirgacheffe, 30ml, bright & floral with notes of jasmine and citrus.',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80&auto=format&fit=crop',
    tag: 'Signature',
  },
  {
    id: 2, category: 'Milk Drinks',
    name: 'Flat White', price: '$5.50',
    desc: 'Double ristretto with velvety micro-foam. Silky, balanced, and rich.',
    img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80&auto=format&fit=crop',
    tag: null,
  },
  {
    id: 3, category: 'Milk Drinks',
    name: 'Caramel Latte', price: '$6.00',
    desc: 'House-made caramel, steamed oat milk, and a double shot of espresso.',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80&auto=format&fit=crop',
    tag: 'Popular',
  },
  {
    id: 4, category: 'Cold Brew',
    name: 'Cold Brew Reserve', price: '$6.50',
    desc: '20-hour cold steep, Colombian dark roast. Deep, chocolatey, zero bitterness.',
    img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80&auto=format&fit=crop',
    tag: null,
  },
  {
    id: 5, category: 'Seasonal',
    name: 'Spiced Autumn Latte', price: '$6.50',
    desc: 'Cardamom, cinnamon, orange zest, and espresso with steamed oat milk.',
    img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&q=80&auto=format&fit=crop',
    tag: 'Seasonal',
  },
  {
    id: 6, category: 'Espresso',
    name: 'Cortado', price: '$4.80',
    desc: 'Equal parts espresso and steamed milk. Pure, intense, perfectly balanced.',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop',
    tag: null,
  },
]

function MenuCard({ item, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        background: '#fff',
        boxShadow: hovered ? 'var(--shadow-warm-lg)' : 'var(--shadow-warm-sm)',
        transition: 'box-shadow 300ms ease',
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <motion.img
          src={item.img}
          alt={item.name}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, transparent 50%, rgba(28,10,0,0.5) 100%)',
        }} />
        {item.tag && (
          <span style={{
            position: 'absolute', top: '14px', left: '14px',
            background: item.tag === 'Seasonal' ? 'linear-gradient(135deg,#B45309,#78350F)' : 'linear-gradient(135deg,var(--gold),#D97706)',
            color: item.tag === 'Seasonal' ? '#fff' : '#1C0A00',
            fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.06em',
            textTransform: 'uppercase', padding: '4px 10px',
            borderRadius: '100px',
          }}>
            {item.tag}
          </span>
        )}
        <span style={{
          position: 'absolute', bottom: '14px', right: '14px',
          fontFamily: 'var(--font-display)',
          fontSize: '1.4rem', fontWeight: 600,
          color: 'var(--gold)',
          textShadow: '0 2px 8px rgba(0,0,0,0.4)',
        }}>
          {item.price}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '20px 22px 24px' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 600,
          color: 'var(--brown-800)',
          marginBottom: '8px',
        }}>
          {item.name}
        </h3>
        <p style={{
          fontSize: '0.875rem',
          color: 'var(--brown-600)',
          lineHeight: 1.6,
          marginBottom: '18px',
        }}>
          {item.desc}
        </p>
        <motion.button
          style={{
            background: hovered
              ? 'linear-gradient(135deg, var(--gold) 0%, #D97706 100%)'
              : 'transparent',
            color: hovered ? '#1C0A00' : 'var(--brown-600)',
            border: `1.5px solid ${hovered ? 'transparent' : 'var(--beige-mid)'}`,
            borderRadius: '10px',
            padding: '10px 20px',
            fontSize: '0.85rem',
            fontWeight: 500,
            width: '100%',
            cursor: 'pointer',
            transition: 'all 250ms ease',
          }}
        >
          Order Now
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function Menu() {
  const [active, setActive] = useState('All')
  const { ref, isInView } = useScrollAnimation()

  const filtered = active === 'All' ? items : items.filter(i => i.category === active)

  return (
    <section id="menu" style={{ padding: 'clamp(80px,10vw,140px) 0', background: 'var(--cream-warm)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '56px' }}>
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
              marginBottom: '12px',
            }}
          >
            Crafted with care
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 600,
              color: 'var(--brown-800)',
              marginBottom: '16px',
            }}
          >
            Our Menu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              color: 'var(--brown-600)',
              fontSize: '1.05rem',
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            From bold single origins to creamy seasonal specials — each cup is a ritual.
          </motion.p>
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: 'flex', gap: '10px', flexWrap: 'wrap',
            justifyContent: 'center', marginBottom: '48px',
          }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '10px 22px',
                borderRadius: '100px',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 220ms ease',
                background: active === cat
                  ? 'linear-gradient(135deg, var(--brown-700), var(--brown-600))'
                  : '#fff',
                color: active === cat ? '#fff' : 'var(--brown-600)',
                border: active === cat ? 'none' : '1.5px solid var(--beige-mid)',
                boxShadow: active === cat ? 'var(--shadow-warm-md)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '28px',
          }}
        >
          {filtered.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
