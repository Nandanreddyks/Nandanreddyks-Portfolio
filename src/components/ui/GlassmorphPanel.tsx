import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassmorphPanelProps {
  children: ReactNode
  className?: string
  delay?: number
  glowIntensity?: 'low' | 'medium' | 'high'
}

export default function GlassmorphPanel({
  children,
  className = '',
  delay = 0,
  glowIntensity = 'medium',
}: GlassmorphPanelProps) {
  const glowMap = {
    low: 'rgba(0, 255, 65, 0.08)',
    medium: 'rgba(0, 255, 65, 0.15)',
    high: 'rgba(0, 255, 65, 0.28)',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        borderColor: glowMap[glowIntensity],
        boxShadow: `0 0 30px ${glowMap[glowIntensity]}, inset 0 0 20px rgba(0,255,65,0.02)`,
      }}
      className={className}
      style={{
        background: 'rgba(0, 255, 65, 0.025)',
        border: `1px solid rgba(0, 255, 65, 0.15)`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '8px',
        padding: '1.5rem',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Corner accent */}
      <span style={{
        position: 'absolute',
        top: 0, left: 0,
        width: 24, height: 24,
        borderTop: '2px solid #00FF41',
        borderLeft: '2px solid #00FF41',
        borderRadius: '8px 0 0 0',
        opacity: 0.7,
      }} />
      <span style={{
        position: 'absolute',
        bottom: 0, right: 0,
        width: 24, height: 24,
        borderBottom: '2px solid #00FF41',
        borderRight: '2px solid #00FF41',
        borderRadius: '0 0 8px 0',
        opacity: 0.7,
      }} />
      {children}
    </motion.div>
  )
}
