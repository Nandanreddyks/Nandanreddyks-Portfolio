import { motion } from 'framer-motion'
import GlassmorphPanel from '@/components/ui/GlassmorphPanel'

const TECH_STACK = [
  {
    category: 'Languages',
    items: ['Python', 'SQL', 'C++'],
  },
  {
    category: 'Libraries & Frameworks',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Seaborn', 'Matplotlib', 'React', 'Tailwind CSS', 'Django', 'FastAPI'],
  },
  {
    category: 'Tools & Platforms',
    items: ['GitHub', 'Jupyter', 'MySQL', 'VS Code', 'Kaggle'],
  },
  {
    category: 'Core Coursework',
    items: ['Machine Learning', 'Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
]

const BIO_LINES = [
  "I'm a Computer Science & Engineering (Data Science) student at P.E.S. College of Engineering, Mandya, passionate about transforming raw data into intelligent, actionable systems.",
  "My expertise spans AI-powered full-stack applications, machine learning pipelines, and NLP — from building AI voice agents and resume screening platforms to cancer cell classifiers.",
  "I thrive at the intersection of AI, Data Science, and modern web development — turning complex problems into elegant, production-ready solutions.",
]

export default function About() {
  return (
    <div className="page-gradient" style={{ minHeight: '100vh', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '4rem' }}
        >
          <span style={{
            fontFamily: 'JetBrains Mono',
            fontSize: '0.72rem',
            color: '#00FF41',
            letterSpacing: '0.2em',
            opacity: 0.7,
            display: 'block',
            marginBottom: '0.75rem',
          }}>
            // 02_ABOUT
          </span>
          <h2 className="text-section" style={{ color: '#e0ffe0' }}>
            WHO AM <span className="neon-text">I</span>
          </h2>
        </motion.div>

        {/* Identity + Bio */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3.5rem' }}
          className="grid-cols-1 md:grid-cols-2"
        >
          <GlassmorphPanel delay={0.1}>
            <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00FF41', boxShadow: '0 0 8px #00FF41', display: 'inline-block', flexShrink: 0 }} />
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#00FF41', letterSpacing: '0.15em' }}>
                identity.json
              </span>
            </div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'rgba(0,255,65,0.5)', lineHeight: 1.8 }}>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>name:</span> <span style={{ color: '#e0ffe0' }}>"Nandan Reddy K S"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>role:</span> <span style={{ color: '#e0ffe0' }}>"AI & Data Science Engineer"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>location:</span> <span style={{ color: '#e0ffe0' }}>"Bangalore, Karnataka"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>phone:</span> <span style={{ color: '#e0ffe0' }}>"6362701671"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>email:</span> <span style={{ color: '#e0ffe0' }}>"nandanreddyks45@gmail.com"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>college:</span> <span style={{ color: '#e0ffe0' }}>"PESCE, Mandya"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>degree:</span> <span style={{ color: '#e0ffe0' }}>"B.E. CSE (Data Science)"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>graduation:</span> <span style={{ color: '#e0ffe0' }}>"Expected 2027"</span></div>
              <div><span style={{ color: 'rgba(0,255,65,0.35)' }}>status:</span> <span style={{ color: '#00FF41' }}>"open_to_work"</span></div>
            </div>
          </GlassmorphPanel>

          <GlassmorphPanel delay={0.2}>
            <div style={{ marginBottom: '0.75rem' }}>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#00FF41', letterSpacing: '0.15em' }}>
                about.md
              </span>
            </div>
            {BIO_LINES.map((line, i) => (
              <p key={i} style={{
                fontFamily: 'Inter',
                fontSize: '0.82rem',
                color: 'rgba(224,255,224,0.55)',
                lineHeight: 1.75,
                marginBottom: i < BIO_LINES.length - 1 ? '0.9rem' : 0,
              }}>
                {line}
              </p>
            ))}
          </GlassmorphPanel>
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2rem' }}
        >
          <span style={{
            fontFamily: 'JetBrains Mono',
            fontSize: '0.7rem',
            color: 'rgba(0,255,65,0.5)',
            letterSpacing: '0.15em',
            display: 'block',
            marginBottom: '1.5rem',
          }}>
            // TECHNICAL ARSENAL
          </span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
          {TECH_STACK.map((group, gi) => (
            <GlassmorphPanel key={group.category} delay={0.1 * gi} glowIntensity="low">
              <div style={{
                fontFamily: 'Orbitron',
                fontSize: '0.62rem',
                color: '#00FF41',
                letterSpacing: '0.15em',
                marginBottom: '0.9rem',
                borderBottom: '1px solid rgba(0,255,65,0.1)',
                paddingBottom: '0.5rem',
              }}>
                {group.category}
              </div>
              <ul style={{ listStyle: 'none' }}>
                {group.items.map((item, ii) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.05 + ii * 0.04 }}
                    style={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: '0.75rem',
                      color: 'rgba(224,255,224,0.55)',
                      padding: '0.25rem 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <span style={{ color: '#00FF41', fontSize: '0.6rem' }}>▸</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </GlassmorphPanel>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ marginTop: '3rem' }}
        >
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(0,255,65,0.5)', letterSpacing: '0.15em', display: 'block', marginBottom: '1.25rem' }}>
            // CERTIFICATIONS
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { title: 'Software Engineering: Implementation and Testing', issuer: 'Coursera', date: 'Nov 2025' },
              { title: 'The Ultimate Job Ready Data Science Course', issuer: 'Code With Harry', date: 'Sep 2025' },
            ].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.9rem 1.25rem',
                  background: 'rgba(0,255,65,0.025)',
                  border: '1px solid rgba(0,255,65,0.1)',
                  borderRadius: '8px',
                  flexWrap: 'wrap', gap: '0.5rem',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: '#e0ffe0', marginBottom: '0.2rem' }}>{cert.title}</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.64rem', color: 'rgba(0,255,65,0.55)' }}>{cert.issuer}</div>
                </div>
                <span style={{ fontFamily: 'Orbitron', fontSize: '0.6rem', color: '#00FF41', letterSpacing: '0.1em' }}>{cert.date}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ marginTop: '3rem' }}
        >
          <GlassmorphPanel glowIntensity="high">
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#00FF41', letterSpacing: '0.15em', marginBottom: '1rem' }}>
              // CORE INTERESTS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {[
                '🤖 AI & Machine Learning',
                '📊 Data Science & EDA',
                '🌐 Full-Stack Web Development',
                '🗣️ NLP & Voice AI',
                '⚡ Python & FastAPI',
                '🧠 RAG & LLM Applications',
              ].map((interest) => (
                <motion.span
                  key={interest}
                  whileHover={{ scale: 1.05, borderColor: '#00FF41' }}
                  style={{
                    fontFamily: 'Inter', fontSize: '0.78rem',
                    color: 'rgba(224,255,224,0.7)',
                    border: '1px solid rgba(0,255,65,0.15)',
                    borderRadius: '20px',
                    padding: '0.35rem 0.85rem',
                    cursor: 'default',
                    transition: 'border-color 0.2s',
                  }}
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </GlassmorphPanel>
        </motion.div>

      </div>
    </div>
  )
}
