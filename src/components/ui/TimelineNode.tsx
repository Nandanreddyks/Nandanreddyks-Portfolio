import { ReactNode, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface Certificate {
  url: string
  label: string
}

interface TimelineNodeProps {
  year: string
  title: string
  subtitle: string
  description: string
  side?: 'left' | 'right'
  index: number
  certificates?: Certificate[]
  children?: ReactNode
}

export default function TimelineNode({
  year,
  title,
  subtitle,
  description,
  side = 'left',
  index,
  certificates,
}: TimelineNodeProps) {
  const [showCert, setShowCert] = useState(false)
  const [certIndex, setCertIndex] = useState(0)
  const isLeft = side === 'left'
  const hasCerts = certificates && certificates.length > 0

  const goNext = () => {
    if (certificates) setCertIndex((prev) => (prev + 1) % certificates.length)
  }
  const goPrev = () => {
    if (certificates) setCertIndex((prev) => (prev - 1 + certificates.length) % certificates.length)
  }

  const renderCertButton = () => {
    if (!hasCerts) return null
    return (
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,255,65,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={() => { setCertIndex(0); setShowCert(true) }}
        style={{
          marginTop: '0.75rem',
          padding: '0.45rem 1.1rem',
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          fontWeight: 700,
          color: '#00FF41',
          background: 'rgba(0,255,65,0.08)',
          border: '1px solid rgba(0,255,65,0.35)',
          borderRadius: '6px',
          cursor: 'pointer',
          boxShadow: '0 0 10px rgba(0,255,65,0.15)',
          transition: 'all 0.3s ease',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <span style={{ fontSize: '0.8rem' }}>📜</span>
        VIEW CERTIFICATE{certificates!.length > 1 ? 'S' : ''} ({String(certificates!.length).padStart(2, '0')})
      </motion.button>
    )
  }

  const renderContent = (align: 'right' | 'left') => (
    <>
      <span style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '0.7rem',
        letterSpacing: '0.12em',
        color: '#00FF41',
        opacity: 0.7,
      }}>
        {year}
      </span>
      <h3 style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '0.95rem',
        fontWeight: 700,
        color: '#e0ffe0',
        margin: '0.3rem 0',
      }}>
        {title}
      </h3>
      <div style={{
        fontFamily: 'JetBrains Mono',
        fontSize: '0.72rem',
        color: '#00FF41',
        opacity: 0.6,
        marginBottom: '0.5rem',
      }}>
        {subtitle}
      </div>
      <p style={{
        fontFamily: 'Inter',
        fontSize: '0.78rem',
        color: 'rgba(224,255,224,0.45)',
        lineHeight: 1.65,
      }}>
        {description}
      </p>
      {renderCertButton()}
    </>
  )

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 48px 1fr',
          alignItems: 'start',
          marginBottom: '3rem',
          position: 'relative',
        }}
      >
        {/* Left content */}
        <div style={{ textAlign: 'right', paddingRight: '1.5rem', paddingTop: '0.25rem' }}>
          {isLeft && renderContent('right')}
        </div>

        {/* Center dot */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
        }}>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: '#000',
              border: '2px solid #00FF41',
              boxShadow: '0 0 12px #00FF41, 0 0 24px rgba(0,255,65,0.3)',
              zIndex: 2,
              flexShrink: 0,
            }}
          />
        </div>

        {/* Right content */}
        <div style={{ paddingLeft: '1.5rem', paddingTop: '0.25rem' }}>
          {!isLeft && renderContent('left')}
        </div>
      </motion.div>

      {/* Certificate Modal Overlay */}
      <AnimatePresence>
        {showCert && hasCerts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCert(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(0,0,0,0.88)',
              backdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              cursor: 'zoom-out',
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '920px',
                width: '100%',
                background: 'rgba(8,18,8,0.97)',
                border: '1px solid rgba(0,255,65,0.25)',
                borderRadius: '12px',
                boxShadow: '0 0 40px rgba(0,255,65,0.15), 0 25px 50px rgba(0,0,0,0.5)',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              {/* Modal header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1.25rem',
                borderBottom: '1px solid rgba(0,255,65,0.15)',
                background: 'rgba(0,255,65,0.03)',
              }}>
                <span style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: '#00FF41',
                }}>
                  📜 {certificates![certIndex].label.toUpperCase()}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {/* Counter */}
                  <span style={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '0.6rem',
                    color: 'rgba(0,255,65,0.5)',
                    letterSpacing: '0.05em',
                  }}>
                    {String(certIndex + 1).padStart(2, '0')} / {String(certificates!.length).padStart(2, '0')}
                  </span>
                  <a
                    href={certificates![certIndex].url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: 'Orbitron, sans-serif',
                      fontSize: '0.55rem',
                      letterSpacing: '0.1em',
                      color: '#00FF41',
                      background: 'rgba(0,255,65,0.1)',
                      border: '1px solid rgba(0,255,65,0.3)',
                      borderRadius: '4px',
                      padding: '0.3rem 0.7rem',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    OPEN FULL ↗
                  </a>
                  <button
                    onClick={() => setShowCert(false)}
                    style={{
                      background: 'none',
                      border: '1px solid rgba(0,255,65,0.3)',
                      color: '#00FF41',
                      width: '28px',
                      height: '28px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s',
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Certificate image with carousel */}
              <div style={{ position: 'relative', padding: '1rem' }}>
                {/* Prev button */}
                {certificates!.length > 1 && (
                  <button
                    onClick={goPrev}
                    style={{
                      position: 'absolute',
                      left: '0.5rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 10,
                      background: 'rgba(0,0,0,0.7)',
                      border: '1px solid rgba(0,255,65,0.35)',
                      color: '#00FF41',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 12px rgba(0,255,65,0.2)',
                      transition: 'all 0.2s',
                    }}
                  >
                    ‹
                  </button>
                )}

                {/* Image */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={certIndex}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                    src={certificates![certIndex].url}
                    alt={certificates![certIndex].label}
                    style={{
                      display: 'block',
                      maxWidth: '100%',
                      maxHeight: '65vh',
                      objectFit: 'contain',
                      borderRadius: '6px',
                      border: '1px solid rgba(0,255,65,0.1)',
                      margin: '0 auto',
                    }}
                  />
                </AnimatePresence>

                {/* Next button */}
                {certificates!.length > 1 && (
                  <button
                    onClick={goNext}
                    style={{
                      position: 'absolute',
                      right: '0.5rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 10,
                      background: 'rgba(0,0,0,0.7)',
                      border: '1px solid rgba(0,255,65,0.35)',
                      color: '#00FF41',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 12px rgba(0,255,65,0.2)',
                      transition: 'all 0.2s',
                    }}
                  >
                    ›
                  </button>
                )}
              </div>

              {/* Dot indicators */}
              {certificates!.length > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  paddingBottom: '1rem',
                }}>
                  {certificates!.map((cert, i) => (
                    <button
                      key={i}
                      onClick={() => setCertIndex(i)}
                      style={{
                        width: i === certIndex ? '24px' : '8px',
                        height: '8px',
                        borderRadius: '4px',
                        background: i === certIndex ? '#00FF41' : 'rgba(0,255,65,0.2)',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: i === certIndex ? '0 0 8px rgba(0,255,65,0.5)' : 'none',
                        padding: 0,
                      }}
                      title={cert.label}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
