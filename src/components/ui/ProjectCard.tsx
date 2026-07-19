import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  type: string
  highlights: string[]
  github?: string
  demo?: string
}

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  // Lock background page scroll when modal is open; restore on close / unmount
  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isExpanded])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientY - rect.top) / rect.height - 0.5
    const y = (e.clientX - rect.left) / rect.width - 0.5
    setRotation({ x: x * -12, y: y * 12 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 })
  }, [])

  return (
    <>
      <motion.div
        layoutId={`card-${project.id}`}
        ref={cardRef}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: index * 0.15,
          layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsExpanded(true)}
        style={{
          cursor: 'pointer',
          perspective: 1000,
          background: 'rgba(0,255,65,0.025)',
          border: '1px solid rgba(0,255,65,0.18)',
          borderRadius: '10px',
          padding: '1.75rem',
          position: 'relative',
          overflow: 'hidden',
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.15s ease, border-color 0.3s ease',
          backdropFilter: 'blur(10px)',
        }}
        whileHover={{
          borderColor: 'rgba(0,255,65,0.5)',
          boxShadow: '0 0 30px rgba(0,255,65,0.12), 0 20px 40px rgba(0,0,0,0.4)',
        }}
      >
        {/* Corner brackets */}
        {['tl', 'br'].map((pos) => (
          <span key={pos} style={{
            position: 'absolute',
            ...(pos === 'tl' ? { top: 0, left: 0 } : { bottom: 0, right: 0 }),
            width: 20, height: 20,
            ...(pos === 'tl'
              ? { borderTop: '2px solid #00FF41', borderLeft: '2px solid #00FF41', borderRadius: '10px 0 0 0' }
              : { borderBottom: '2px solid #00FF41', borderRight: '2px solid #00FF41', borderRadius: '0 0 10px 0' }
            ),
            opacity: 0.6,
          }} />
        ))}

        {/* Project type badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(0,255,65,0.1)',
          border: '1px solid rgba(0,255,65,0.25)',
          borderRadius: '4px',
          padding: '0.2rem 0.6rem',
          marginBottom: '1rem',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00FF41', display: 'inline-block' }} />
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#00FF41', letterSpacing: '0.1em' }}>
            {project.type}
          </span>
        </div>

        <h3 style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '1.05rem',
          fontWeight: 700,
          color: '#e0ffe0',
          marginBottom: '0.75rem',
          lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.8125rem',
          color: 'rgba(224,255,224,0.5)',
          lineHeight: 1.65,
          marginBottom: '1.25rem',
        }}>
          {project.description}
        </p>

        {/* Tech stack chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '0.65rem',
              color: '#00FF41',
              background: 'rgba(0,255,65,0.07)',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: '3px',
              padding: '0.2rem 0.5rem',
              letterSpacing: '0.05em',
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Expand hint */}
        <div style={{
          fontFamily: 'JetBrains Mono',
          fontSize: '0.65rem',
          color: 'rgba(0,255,65,0.4)',
          letterSpacing: '0.1em',
          marginTop: 'auto',
        }}>
          [ CLICK TO EXPAND ]
        </div>

        {/* Hover gradient overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(0,255,65,0.04) 0%, transparent 70%)',
            borderRadius: 10,
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            <motion.div
              layoutId={`card-${project.id}`}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                maxWidth: '720px',
                maxHeight: '85vh',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                background: '#030a03',
                border: '1px solid rgba(0,255,65,0.3)',
                borderRadius: '12px',
                boxShadow: '0 0 60px rgba(0,255,65,0.1)',
              }}
            >
              {/* Code editor header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.25rem',
                borderBottom: '1px solid rgba(0,255,65,0.1)',
                background: 'rgba(0,255,65,0.03)',
              }}>
                {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => (
                  <span key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c, display: 'inline-block' }} />
                ))}
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(0,255,65,0.5)', marginLeft: '0.5rem' }}>
                  {project.title.toLowerCase().replace(/\s+/g, '-')}.md
                </span>
                <button
                  onClick={() => setIsExpanded(false)}
                  style={{
                    marginLeft: 'auto',
                    background: 'none',
                    border: 'none',
                    color: 'rgba(0,255,65,0.5)',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    fontFamily: 'JetBrains Mono',
                  }}
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                  <span style={{
                    fontFamily: 'JetBrains Mono', fontSize: '0.7rem',
                    color: 'rgba(0,255,65,0.4)', display: 'block', marginBottom: '0.25rem',
                  }}>
                    # project overview
                  </span>
                  <h2 style={{ fontFamily: 'Orbitron', fontSize: '1.4rem', color: '#e0ffe0', marginBottom: '1rem' }}>
                    {project.title}
                  </h2>
                </div>

                <p style={{
                  fontFamily: 'Inter', fontSize: '0.875rem',
                  color: 'rgba(224,255,224,0.65)', lineHeight: 1.75, marginBottom: '1.5rem',
                }}>
                  {project.description}
                </p>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(0,255,65,0.5)', marginBottom: '0.75rem' }}>
                    ## key highlights
                  </div>
                  {project.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                        marginBottom: '0.6rem',
                      }}
                    >
                      <span style={{ color: '#00FF41', fontFamily: 'JetBrains Mono', fontSize: '0.75rem', flexShrink: 0 }}>→</span>
                      <span style={{ fontFamily: 'Inter', fontSize: '0.8125rem', color: 'rgba(224,255,224,0.6)', lineHeight: 1.6 }}>
                        {h}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(0,255,65,0.5)', marginBottom: '0.75rem' }}>
                    ## tech stack
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {project.tech.map((t) => (
                      <span key={t} style={{
                        fontFamily: 'JetBrains Mono', fontSize: '0.72rem',
                        color: '#00FF41', background: 'rgba(0,255,65,0.08)',
                        border: '1px solid rgba(0,255,65,0.25)', borderRadius: '4px',
                        padding: '0.3rem 0.7rem',
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.github || project.demo) && (
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" style={{
                        fontFamily: 'JetBrains Mono', fontSize: '0.75rem',
                        color: '#00FF41', border: '1px solid rgba(0,255,65,0.3)',
                        borderRadius: '4px', padding: '0.5rem 1rem', textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}>
                        [ GitHub ]
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" style={{
                        fontFamily: 'JetBrains Mono', fontSize: '0.75rem',
                        color: '#000', background: '#00FF41',
                        border: '1px solid #00FF41', borderRadius: '4px',
                        padding: '0.5rem 1rem', textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}>
                        [ Live Demo ]
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
