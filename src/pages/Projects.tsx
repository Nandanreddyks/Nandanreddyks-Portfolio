import { motion } from 'framer-motion'
import ProjectCard from '@/components/ui/ProjectCard'

const PROJECTS = [
  {
    id: 'supportgenie',
    title: 'SupportGenie - AI Voice Support Agent',
    description:
      'A full-stack AI voice agent featuring a custom 9-intent classification engine and real-time sentiment analysis to automate customer support and trigger proactive escalations. Implements a zero-hallucination RAG pipeline for accurate policy retrieval.',
    type: 'AI · FULL-STACK',
    tech: ['React', 'FastAPI', 'Groq (LLaMA 3)', 'RAG'],
    highlights: [
      'Built a custom 9-intent classification engine with real-time sentiment analysis',
      'Implemented zero-hallucination RAG pipeline using SentenceTransformers and Groq (LLaMA 3)',
      'Enabled accurate policy retrieval and dynamic natural language voice responses',
      'Developed a real-time enterprise dashboard integrating REST APIs',
      'Monitored business metrics, customer satisfaction scores, and live API health',
      'Automated customer support with proactive escalation triggers',
    ],
    github: 'https://github.com/Nandanreddyks',
    demo: undefined,
  },
  {
    id: 'resume-screening',
    title: 'AI-Powered Resume Screening System',
    description:
      'A web-based recruitment platform that automates resume analysis and candidate evaluation by integrating AI, NLP, and Machine Learning techniques. Uses SpaCy for information extraction and Sentence Transformers for semantic similarity analysis.',
    type: 'AI · NLP · WEB APP',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'Django', 'SpaCy', 'Sentence Transformers', 'Groq LLaMA'],
    highlights: [
      'Developed a web-based recruitment platform automating resume analysis',
      'Implemented information extraction using SpaCy to parse resumes',
      'Utilized Sentence Transformers for semantic similarity candidate-job matching',
      'Integrated Groq LLaMA for automated candidate rankings and resume summaries',
      'Generated skill gap analyses and personalized interview recommendations',
      'Built end-to-end pipeline from resume upload to AI-driven evaluation',
    ],
    github: 'https://github.com/Nandanreddyks',
    demo: undefined,
  },
  {
    id: 'cancer-prediction',
    title: 'Cancer Cells Prediction System',
    description:
      'A machine learning pipeline to predict benign or malignant cancer diagnoses by analyzing morphological, histopathological, and demographic features. Generated a 1,000+ record synthetic patient dataset and trained multiple models.',
    type: 'ML · HEALTHCARE AI',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Faker'],
    highlights: [
      'Developed end-to-end ML pipeline to classify cancer diagnoses (benign/malignant)',
      'Generated 1,000+ synthetic patient records using Faker for dataset creation',
      'Performed data imputation, feature engineering, and label encoding',
      'Trained and compared Random Forest, SVM, and Gradient Boosting with GridSearchCV',
      'Evaluated using Accuracy, Precision, Recall, F1-Score, and ROC-AUC metrics',
      'Analyzed feature importance to identify top clinical predictors',
    ],
    github: 'https://github.com/Nandanreddyks/Cancer-cells-prediction-.git',
    demo: undefined,
  },
]

const STATS = [
  { label: 'Projects Built', value: '05' },
  { label: 'Technologies', value: '15+' },
  { label: 'AI Models', value: '05+' },
  { label: 'Certifications', value: '04' },
]

export default function Projects() {
  return (
    <div className="page-gradient" style={{ minHeight: '100vh', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '1rem' }}
        >
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#00FF41', letterSpacing: '0.2em', opacity: 0.7, display: 'block', marginBottom: '0.75rem' }}>
            // 04_PROJECTS
          </span>
          <h2 className="text-section" style={{ color: '#e0ffe0' }}>
            WORK <span className="neon-text">SHOWCASE</span>
          </h2>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            marginBottom: '3.5rem',
            padding: '1.25rem',
            background: 'rgba(0,255,65,0.02)',
            border: '1px solid rgba(0,255,65,0.1)',
            borderRadius: '8px',
          }}
          className="grid-cols-2 md:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontFamily: 'Orbitron', fontSize: '1.6rem', fontWeight: 900, color: '#00FF41', textShadow: '0 0 15px #00FF41aa' }}>
                {s.value}
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(224,255,224,0.4)', letterSpacing: '0.1em', marginTop: '0.25rem' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Experience highlight — British Airways */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            marginBottom: '2rem',
            padding: '1.5rem 1.75rem',
            background: 'rgba(0,255,65,0.025)',
            border: '1px solid rgba(0,255,65,0.15)',
            borderRadius: '10px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 0, top: '15%', bottom: '15%', width: 3, background: 'linear-gradient(to bottom, transparent, #10B981, transparent)', borderRadius: 3 }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '1.5rem' }}>✈️</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'Orbitron', fontSize: '0.85rem', fontWeight: 700, color: '#e0ffe0' }}>British Airways — Data Science Simulation</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.58rem', background: '#10B981', color: '#000', borderRadius: '3px', padding: '0.1rem 0.45rem', fontWeight: 700 }}>Feb 2026 · Forage</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(0,255,65,0.55)', marginBottom: '0.5rem' }}>
                Python · Web Scraping · Predictive Modeling · Customer Analytics
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {[
                  'Scraped and analysed customer review data to uncover actionable insights',
                  'Built a predictive model to understand customer buying behaviour',
                  'Focused on data science as a critical success driver for airline operations',
                ].map((pt, i) => (
                  <li key={i} style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'rgba(224,255,224,0.5)', display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: '#10B981', flexShrink: 0 }}>▸</span>{pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            padding: '2rem',
            border: '1px dashed rgba(0,255,65,0.15)',
            borderRadius: '8px',
          }}
        >
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'rgba(0,255,65,0.4)', marginBottom: '1rem' }}>
            // more projects on GitHub
          </p>
          <motion.a
            href="https://github.com/Nandanreddyks"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05, color: '#00FF41' }}
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '0.78rem',
              color: 'rgba(0,255,65,0.6)',
              letterSpacing: '0.12em',
              textDecoration: 'none',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: '4px',
              padding: '0.6rem 1.4rem',
              display: 'inline-block',
              transition: 'all 0.25s ease',
            }}
          >
            [ VIEW ALL ON GITHUB ]
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}
