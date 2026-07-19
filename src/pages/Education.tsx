import { useRef } from 'react'
import { motion } from 'framer-motion'

/* Animated CSS background orbs — lightweight, no extra canvas */
function AnimatedBg() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Large slow-drifting orbs */}
      {[
        { size: 420, x: '15%', y: '20%', dur: 18, dx: 40, dy: 30, opacity: 0.055 },
        { size: 320, x: '70%', y: '60%', dur: 22, dx: -35, dy: -25, opacity: 0.04 },
        { size: 260, x: '45%', y: '80%', dur: 26, dx: 20, dy: -40, opacity: 0.05 },
        { size: 200, x: '80%', y: '10%', dur: 20, dx: -28, dy: 35, opacity: 0.035 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, orb.dx, -orb.dx / 2, 0],
            y: [0, orb.dy, -orb.dy / 2, 0],
          }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
          style={{
            position: 'absolute',
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, rgba(0,255,65,${orb.opacity}) 0%, transparent 70%)`,
            filter: 'blur(40px)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Subtle moving grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,255,65,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,65,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
      }} />

      {/* Vertical neon glow line — center spine */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '8%',
        bottom: '8%',
        width: 1,
        background: 'linear-gradient(to bottom, transparent, rgba(0,255,65,0.35) 20%, rgba(0,255,65,0.35) 80%, transparent)',
        transform: 'translateX(-50%)',
        boxShadow: '0 0 12px rgba(0,255,65,0.2)',
      }} />
    </div>
  )
}

const EDUCATION_NODES = [
  {
    year: '2022',
    label: 'PESCE — Enrolled',
    description: 'B.E. CSE (Data Science) begins at P.E.S. College of Engineering.',
  },
  {
    year: '2026',
    label: 'British Airways Simulation',
    description: 'Data Science Job Simulation via Forage — real-world airline data analysis.',
  },
  {
    year: '2026',
    label: 'OdNest — Data Science Intern',
    description: 'Three-month internship with Certificate of Outstanding Performance.',
  },
  {
    year: '2027',
    label: 'Expected Graduation',
    description: 'B.E. CSE (Data Science) — P.E.S. College of Engineering.',
  },
]

const TIMELINE = [
  {
    year: '2022 – Present',
    title: 'B.E. Computer Science & Engineering',
    subtitle: 'P.E.S. College of Engineering (PESCE), Mandya · Data Science Specialization',
    badge: 'Expected 2027',
    description:
      'Pursuing B.E. in CSE with a Data Science specialization. Core coursework includes Machine Learning, Data Structures, DBMS, Operating Systems, and Computer Networks. Building expertise in Python, SQL, and the full ML pipeline.',
    icon: '🎓',
    color: '#00FF41',
  },
  {
    year: 'Feb 2026',
    title: 'Data Science Job Simulation',
    subtitle: 'British Airways · via Forage',
    badge: 'Internship Simulation',
    description:
      'Completed a virtual simulation focusing on how data science drives British Airways\' success. Scraped and analysed customer review data to uncover actionable insights. Built a predictive model to understand factors that influence customer buying behaviour.',
    icon: '✈️',
    color: '#10B981',
  },
  {
    year: 'Mar – May 2026',
    title: 'Data Science Intern',
    subtitle: 'OdNest',
    badge: 'Internship',
    description:
      'Completed a three-month Data Science Internship, earning a "Certificate of Outstanding Performance" for exceptional contributions and high-quality work. Processed and analyzed a 50K+ vehicle dataset, performing comprehensive EDA and feature engineering to evaluate the impact of age, mileage, and market trends on car resale values. Developed and optimized ML models (Linear Regression and Random Forest Regressor) to accurately forecast car prices, evaluating model success using MAPE, RMSE, and MAE metrics.',
    icon: '🏢',
    color: '#3B82F6',
  },
  {
    year: '2027',
    title: 'Expected Graduation',
    subtitle: 'B.E. CSE (Data Science) · PESCE, Mandya',
    badge: 'Final Year',
    description:
      'Final year of study with deep focus on applied machine learning, data engineering, and end-to-end project development. Building data-powered applications and predictive systems ready for real-world deployment.',
    icon: '🚀',
    color: '#00FF41',
  },
]

export default function Education() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '7rem 2rem 5rem',
      }}
    >
      <AnimatedBg />

      {/* Content centered */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '780px', margin: '0 auto' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <span style={{
            fontFamily: 'JetBrains Mono', fontSize: '0.7rem',
            color: '#00FF41', letterSpacing: '0.2em', opacity: 0.65,
            display: 'block', marginBottom: '0.75rem',
          }}>
            // 03_EDUCATION
          </span>
          <h2 style={{
            fontFamily: 'Orbitron',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: '#fff',
            lineHeight: 1.1,
            letterSpacing: '0.04em',
          }}>
            ACADEMIC{' '}
            <span style={{ color: '#00FF41', textShadow: '0 0 20px #00FF41aa' }}>
              JOURNEY
            </span>
          </h2>
        </motion.div>

        {/* Timeline — vertical, centered */}
        <div style={{ position: 'relative' }}>
          {TIMELINE.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', alignItems: 'flex-start' }}
            >
              {/* Left — timeline dot + line */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: '1.2rem' }}>
                {/* Glowing dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.3, type: 'spring', stiffness: 200 }}
                  style={{
                    width: 16, height: 16,
                    borderRadius: '50%',
                    background: '#000',
                    border: `2px solid ${entry.color}`,
                    boxShadow: `0 0 10px ${entry.color}aa, 0 0 22px ${entry.color}44`,
                    zIndex: 2, flexShrink: 0,
                  }}
                />
                {/* Connector line — only between nodes */}
                {i < TIMELINE.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 + 0.5 }}
                    style={{
                      width: 1, flexGrow: 1, minHeight: 60,
                      background: `linear-gradient(to bottom, ${entry.color}88, rgba(0,255,65,0.1))`,
                      transformOrigin: 'top', marginTop: 4,
                    }}
                  />
                )}
              </div>

              {/* Right — card */}
              <motion.div
                whileHover={{ borderColor: `${entry.color}55`, boxShadow: `0 0 24px ${entry.color}18` }}
                style={{
                  flex: 1,
                  padding: '1.5rem 1.75rem',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(0,255,65,0.12)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Top-left accent line */}
                <div style={{
                  position: 'absolute', left: 0, top: '10%', bottom: '10%',
                  width: 3,
                  background: `linear-gradient(to bottom, transparent, ${entry.color}, transparent)`,
                  borderRadius: 3,
                }} />

                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{entry.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                      <span style={{
                        fontFamily: 'Orbitron', fontSize: '0.6rem',
                        color: entry.color, letterSpacing: '0.15em',
                      }}>
                        {entry.year}
                      </span>
                      <span style={{
                        fontFamily: 'JetBrains Mono', fontSize: '0.58rem',
                        color: '#000', background: entry.color,
                        borderRadius: '3px', padding: '0.1rem 0.45rem',
                        letterSpacing: '0.08em', fontWeight: 700,
                      }}>
                        {entry.badge}
                      </span>
                    </div>
                    <h3 style={{
                      fontFamily: 'Orbitron', fontSize: '0.95rem', fontWeight: 700,
                      color: '#f0fff0', marginBottom: '0.2rem', lineHeight: 1.3,
                    }}>
                      {entry.title}
                    </h3>
                    <div style={{
                      fontFamily: 'JetBrains Mono', fontSize: '0.63rem',
                      color: 'rgba(0,255,65,0.55)', letterSpacing: '0.04em',
                      marginBottom: '0.7rem', lineHeight: 1.6,
                    }}>
                      {entry.subtitle}
                    </div>
                  </div>
                </div>
                <p style={{
                  fontFamily: 'Inter', fontSize: '0.8rem',
                  color: 'rgba(210,255,220,0.55)', lineHeight: 1.75,
                }}>
                  {entry.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom college detail card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: '1rem',
            padding: '1.25rem 1.75rem',
            background: 'rgba(0,255,65,0.03)',
            border: '1px solid rgba(0,255,65,0.1)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(0,255,65,0.45)', letterSpacing: '0.12em', marginBottom: '0.3rem' }}>
              INSTITUTION
            </div>
            <div style={{ fontFamily: 'Orbitron', fontSize: '0.78rem', color: '#e0ffe0', fontWeight: 600 }}>
              P.E.S. College of Engineering
            </div>
            <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'rgba(224,255,224,0.4)', marginTop: '0.15rem' }}>
              Mandya, Karnataka — Est. 1962
            </div>
          </div>
          <div style={{ height: 40, width: 1, background: 'rgba(0,255,65,0.15)' }} />
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(0,255,65,0.45)', letterSpacing: '0.12em', marginBottom: '0.3rem' }}>
              PROGRAM
            </div>
            <div style={{ fontFamily: 'Orbitron', fontSize: '0.78rem', color: '#e0ffe0', fontWeight: 600 }}>
              B.E. CSE — Data Science
            </div>
            <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'rgba(224,255,224,0.4)', marginTop: '0.15rem' }}>
              Batch 2023 – 2027
            </div>
          </div>
          <div style={{ height: 40, width: 1, background: 'rgba(0,255,65,0.15)' }} />
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(0,255,65,0.45)', letterSpacing: '0.12em', marginBottom: '0.3rem' }}>
              AFFILIATION
            </div>
            <div style={{ fontFamily: 'Orbitron', fontSize: '0.78rem', color: '#e0ffe0', fontWeight: 600 }}>
              VTU, Belagavi
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
