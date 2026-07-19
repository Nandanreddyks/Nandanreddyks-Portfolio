import { motion } from 'framer-motion'
import ContactForm from '@/components/ui/ContactForm'
import TimelineNode from '@/components/ui/TimelineNode'

const EXPERIENCE = [
  {
    year: '2026',
    title: 'Data Science Intern',
    subtitle: 'OdNest | March 2026 – May 2026',
    description: 'Completed a three-month Data Science Internship, earning a "Certificate of Outstanding Performance" for exceptional contributions and high-quality work. Processed and analyzed a 50K+ vehicle dataset, performing comprehensive Exploratory Data Analysis (EDA) and feature engineering to evaluate the impact of age, mileage, and market trends on car resale values. Developed and optimized machine learning models (Linear Regression and Random Forest Regressor) to accurately forecast car prices, evaluating model success using MAPE, RMSE, and MAE metrics.',
    side: 'left' as const,
    certificates: [
      { url: '/odnest-outstanding-performance.png', label: 'Certificate of Outstanding Performance' },
      { url: '/odnest-internship-completion.png', label: 'Certificate of Internship Completion' },
      { url: '/odnest-training-completion.png', label: 'Certificate of Training Completion' },
    ],
  },
  {
    year: '2026',
    title: 'Data Science Job Simulation',
    subtitle: 'British Airways (via Forage)',
    description: 'Completed a simulation focusing on how data science is a critical component of British Airways\' success. Scraped and analysed customer review data to uncover findings and derive actionable insights. Built a predictive model to understand factors that influence customer buying behaviour.',
    side: 'right' as const,
  },
]

const SOCIAL_LINKS = [
  { id: 'contact-github', label: 'GitHub', url: 'https://github.com/nandan-reddy-ks', icon: '⌥' },
  { id: 'contact-linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/nandan-reddy-ks', icon: '↗' },
  { id: 'contact-email', label: 'Email', url: 'mailto:nandanreddyks45@gmail.com', icon: '✉' },
  { id: 'contact-kaggle', label: 'Kaggle', url: 'https://kaggle.com/nandanreddyks', icon: '📊' },
]

export default function Contact() {
  return (
    <div className="page-gradient" style={{ minHeight: '100vh', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem', textAlign: 'center' }}
        >
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#00FF41', letterSpacing: '0.2em', opacity: 0.7, display: 'block', marginBottom: '0.75rem' }}>
            // 05_CONNECT
          </span>
          <h1 className="text-section" style={{ color: '#e0ffe0' }}>
            EXPERIENCE & <span className="neon-text">CONNECT</span>
          </h1>
          <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(224,255,224,0.4)', marginTop: '0.75rem' }}>
            Let's build something intelligent together.
          </p>
        </motion.div>

        {/* Split layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'start',
        }}
          className="grid-cols-1 md:grid-cols-2"
        >
          {/* Left — Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '0.7rem',
              color: 'rgba(0,255,65,0.5)',
              letterSpacing: '0.15em',
              marginBottom: '2rem',
            }}>
              // EXPERIENCE TIMELINE
            </div>

            {/* Timeline container */}
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                top: 0,
                bottom: 0,
                width: 1,
                background: 'linear-gradient(to bottom, transparent, rgba(0,255,65,0.3) 10%, rgba(0,255,65,0.3) 90%, transparent)',
              }} />

              {EXPERIENCE.map((exp, i) => (
                <TimelineNode
                  key={i}
                  index={i}
                  year={exp.year}
                  title={exp.title}
                  subtitle={exp.subtitle}
                  description={exp.description}
                  side={exp.side}
                  certificates={exp.certificates}
                />
              ))}
            </div>

            {/* Skills gained */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={{
                marginTop: '2rem',
                padding: '1.25rem',
                background: 'rgba(0,255,65,0.025)',
                border: '1px solid rgba(0,255,65,0.12)',
                borderRadius: '8px',
              }}
            >
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#00FF41', letterSpacing: '0.12em', marginBottom: '0.75rem' }}>
                // GAINED EXPERTISE
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {['AI Agents', 'RAG Pipelines', 'NLP', 'Full-Stack Dev', 'ML Pipelines', 'React/FastAPI'].map((skill) => (
                  <span key={skill} style={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '0.64rem',
                    color: 'rgba(0,255,65,0.7)',
                    background: 'rgba(0,255,65,0.06)',
                    border: '1px solid rgba(0,255,65,0.15)',
                    borderRadius: '3px',
                    padding: '0.2rem 0.5rem',
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
            >
              {SOCIAL_LINKS.map((link) => (
                <motion.a
                  key={link.id}
                  id={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.08, borderColor: '#00FF41', color: '#00FF41' }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '0.72rem',
                    color: 'rgba(224,255,224,0.5)',
                    border: '1px solid rgba(0,255,65,0.2)',
                    borderRadius: '4px',
                    padding: '0.4rem 0.9rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ fontSize: '0.9rem' }}>{link.icon}</span>
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '0.7rem',
              color: 'rgba(0,255,65,0.5)',
              letterSpacing: '0.15em',
              marginBottom: '2rem',
            }}>
              // SEND MESSAGE
            </div>

            <div style={{
              padding: '2rem',
              background: 'rgba(0,255,65,0.02)',
              border: '1px solid rgba(0,255,65,0.12)',
              borderRadius: '10px',
              backdropFilter: 'blur(10px)',
              position: 'relative',
            }}>
              {/* Corner accents */}
              {[
                { top: 0, left: 0, borderTop: '2px solid rgba(0,255,65,0.4)', borderLeft: '2px solid rgba(0,255,65,0.4)', borderRadius: '10px 0 0 0' },
                { bottom: 0, right: 0, borderBottom: '2px solid rgba(0,255,65,0.4)', borderRight: '2px solid rgba(0,255,65,0.4)', borderRadius: '0 0 10px 0' },
              ].map((s, i) => (
                <span key={i} style={{ position: 'absolute', width: 20, height: 20, ...s }} />
              ))}

              <ContactForm />
            </div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', background: 'rgba(0,255,65,0.02)', border: '1px solid rgba(0,255,65,0.08)', borderRadius: '6px' }}
            >
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(0,255,65,0.4)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                // DIRECT CONTACT
              </div>
              <a href="mailto:nandanreddyks45@gmail.com" style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '0.78rem',
                color: 'rgba(0,255,65,0.7)',
                textDecoration: 'none',
                display: 'block',
              }}>
                nandanreddyks45@gmail.com
              </a>
              <div style={{ fontFamily: 'Inter', fontSize: '0.72rem', color: 'rgba(224,255,224,0.3)', marginTop: '0.25rem' }}>
                Bangalore, Karnataka, India
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </div>
  )
}
