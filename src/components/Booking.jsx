import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']
const partyOptions = ['1 person', '2 people', '3 people', '4 people', '5–6 people', '7+ people']

function Field({ label, children, error }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{
        color: 'var(--brown-700)',
        fontSize: '0.825rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
      }}>
        {label}
      </label>
      {children}
      {error && <span style={{ color: '#DC2626', fontSize: '0.75rem' }}>{error}</span>}
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '12px',
  border: '1.5px solid var(--beige-mid)',
  background: '#fff',
  color: 'var(--brown-800)',
  fontSize: '0.95rem',
  fontFamily: 'var(--font-body)',
  outline: 'none',
  transition: 'border-color 200ms ease, box-shadow 200ms ease',
  boxSizing: 'border-box',
}

export default function Booking() {
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '', party: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const { ref, isInView } = useScrollAnimation()

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.email.includes('@')) e.email = 'Please enter a valid email'
    if (!form.date) e.date = 'Please select a date'
    if (!form.time) e.time = 'Please select a time'
    if (!form.party) e.party = 'Please select party size'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  const focusStyle = (key) => ({
    ...inputStyle,
    borderColor: errors[key] ? '#DC2626' : form[key] ? 'var(--brown-600)' : inputStyle.border,
  })

  return (
    <section id="booking" style={{
      padding: 'clamp(80px,10vw,140px) 0',
      background: 'var(--cream-warm)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,440px),1fr))',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'center',
        }}>
          {/* Left info */}
          <div ref={ref}>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{ color: 'var(--brown-500)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}
            >
              Reserve
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: 600,
                color: 'var(--brown-800)',
                lineHeight: 1.15,
                marginBottom: '20px',
              }}
            >
              Book your<br />
              <em style={{ color: 'var(--brown-600)', fontStyle: 'italic' }}>perfect table</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ color: 'var(--brown-600)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '36px' }}
            >
              Secure your spot in our cozy space. We hold reservations for 15 minutes — arrive, settle in, and let us take care of the rest.
            </motion.p>

            {[
              { icon: '📍', label: 'Location', value: '12 Maple Street, East Village' },
              { icon: '🕐', label: 'Hours', value: 'Mon–Fri 7am–8pm · Sat–Sun 8am–9pm' },
              { icon: '📞', label: 'Phone', value: '+1 (212) 555-0147' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                style={{ display: 'flex', gap: '14px', marginBottom: '16px', alignItems: 'flex-start' }}
              >
                <div style={{
                  width: '40px', height: '40px', flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--brown-700), var(--brown-600))',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span aria-hidden="true" style={{ fontSize: '1rem' }}>{item.icon}</span>
                </div>
                <div>
                  <div style={{ color: 'var(--brown-500)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '2px' }}>
                    {item.label}
                  </div>
                  <div style={{ color: 'var(--brown-700)', fontSize: '0.9rem' }}>{item.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            style={{
              background: '#fff',
              borderRadius: '28px',
              padding: 'clamp(28px, 4vw, 44px)',
              boxShadow: 'var(--shadow-warm-xl)',
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ textAlign: 'center', padding: '20px 0' }}
              >
                <div style={{
                  width: '64px', height: '64px',
                  background: 'linear-gradient(135deg, var(--gold), #D97706)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: '0 8px 24px rgba(251,191,36,0.4)',
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C0A00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--brown-800)', marginBottom: '10px' }}>
                  Table Reserved!
                </h3>
                <p style={{ color: 'var(--brown-600)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  We've sent a confirmation to <strong>{form.email}</strong>. See you soon, {form.name.split(' ')[0]}!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--brown-800)', marginBottom: '4px' }}>
                  Make a Reservation
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <Field label="Your Name" error={errors.name}>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      style={focusStyle('name')}
                      onFocus={e => e.target.style.borderColor = 'var(--brown-600)'}
                      onBlur={e => e.target.style.borderColor = errors.name ? '#DC2626' : form.name ? 'var(--brown-600)' : 'var(--beige-mid)'}
                      aria-label="Your name"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      style={focusStyle('email')}
                      onFocus={e => e.target.style.borderColor = 'var(--brown-600)'}
                      onBlur={e => e.target.style.borderColor = errors.email ? '#DC2626' : form.email ? 'var(--brown-600)' : 'var(--beige-mid)'}
                      aria-label="Email address"
                    />
                  </Field>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <Field label="Date" error={errors.date}>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={form.date}
                      onChange={e => set('date', e.target.value)}
                      style={focusStyle('date')}
                      onFocus={e => e.target.style.borderColor = 'var(--brown-600)'}
                      onBlur={e => e.target.style.borderColor = errors.date ? '#DC2626' : form.date ? 'var(--brown-600)' : 'var(--beige-mid)'}
                      aria-label="Reservation date"
                    />
                  </Field>
                  <Field label="Time" error={errors.time}>
                    <select
                      value={form.time}
                      onChange={e => set('time', e.target.value)}
                      style={{ ...focusStyle('time'), appearance: 'none', cursor: 'pointer' }}
                      aria-label="Reservation time"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>

                <Field label="Party Size" error={errors.party}>
                  <select
                    value={form.party}
                    onChange={e => set('party', e.target.value)}
                    style={{ ...focusStyle('party'), appearance: 'none', cursor: 'pointer' }}
                    aria-label="Party size"
                  >
                    <option value="">Select party size</option>
                    {partyOptions.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </Field>

                <Field label="Special Requests (optional)">
                  <textarea
                    placeholder="Allergies, seating preferences, special occasions…"
                    value={form.notes}
                    onChange={e => set('notes', e.target.value)}
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '88px' }}
                    onFocus={e => e.target.style.borderColor = 'var(--brown-600)'}
                    onBlur={e => e.target.style.borderColor = form.notes ? 'var(--brown-600)' : 'var(--beige-mid)'}
                    aria-label="Special requests"
                  />
                </Field>

                <motion.button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, var(--brown-700) 0%, var(--brown-950) 100%)',
                    color: '#fff',
                    padding: '16px',
                    borderRadius: '14px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    border: 'none',
                    width: '100%',
                    marginTop: '4px',
                    boxShadow: 'var(--shadow-warm-md)',
                  }}
                  whileHover={{ scale: 1.02, boxShadow: 'var(--shadow-warm-lg)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                >
                  Confirm Reservation
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
