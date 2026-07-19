import { useState, useCallback, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useGlitch } from '@/hooks/useGlitch'

interface GlitchButtonProps {
  children: string
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary'
  id?: string
  icon?: ReactNode
  download?: boolean
}

export default function GlitchButton({
  children,
  onClick,
  href,
  variant = 'primary',
  id,
  icon,
  download = false,
}: GlitchButtonProps) {
  const { displayText, scramble, reset } = useGlitch()
  const [ripple, setRipple] = useState(false)
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 })

  const handleMouseEnter = useCallback(() => {
    scramble(children)
  }, [children, scramble])

  const handleMouseLeave = useCallback(() => {
    reset(children)
  }, [children, reset])

  const handleClick = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setRipplePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    setRipple(true)
    setTimeout(() => setRipple(false), 600)
    onClick?.()
  }, [onClick])

  const isPrimary = variant === 'primary'

  const style: React.CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: '0.8125rem',
    letterSpacing: '0.15em',
    fontWeight: 600,
    padding: '0.75rem 2rem',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    border: isPrimary ? '1px solid #00FF41' : '1px solid rgba(0,255,65,0.4)',
    background: isPrimary
      ? 'linear-gradient(135deg, rgba(0,255,65,0.12) 0%, rgba(0,255,65,0.05) 100%)'
      : 'transparent',
    color: '#00FF41',
    boxShadow: isPrimary
      ? '0 0 15px rgba(0,255,65,0.2), inset 0 0 10px rgba(0,255,65,0.05)'
      : 'none',
    transition: 'all 0.3s ease',
    userSelect: 'none',
  }

  const content = (
    <>
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <span>{displayText || children}</span>

      {/* Ripple effect */}
      {ripple && (
        <motion.span
          initial={{ scale: 0, opacity: 0.4 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: ripplePos.x,
            top: ripplePos.y,
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'rgba(0,255,65,0.35)',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Scan line shimmer on hover */}
      <motion.span
        initial={{ x: '-100%', opacity: 0 }}
        whileHover={{ x: '200%', opacity: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: 0, bottom: 0,
          width: '40%',
          background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.4), transparent)',
          pointerEvents: 'none',
        }}
      />
    </>
  )

  if (href) {
    return (
      <motion.a
        id={id}
        href={href}
        download={download}
        style={style}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(0,255,65,0.35)' }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      id={id}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(0,255,65,0.35)' }}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  )
}
