import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { hash: 'home',      label: 'HOME',      id: 'nav-home' },
  { hash: 'about',     label: 'ABOUT',     id: 'nav-about' },
  { hash: 'education', label: 'EDUCATION', id: 'nav-education' },
  { hash: 'projects',  label: 'PROJECTS',  id: 'nav-projects' },
  { hash: 'contact',   label: 'CONTACT',   id: 'nav-contact' },
]

function smoothScrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver to track which section is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = []
    NAV_LINKS.forEach(({ hash }) => {
      const el = document.getElementById(hash)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(hash) },
        { threshold: 0.35 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleNav = useCallback((hash: string) => {
    smoothScrollTo(hash)
    setMenuOpen(false)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(0,0,0,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,65,0.1)' : '1px solid transparent',
        transition: 'all 0.4s ease',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => handleNav('home')}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '1.1rem',
            fontWeight: 700,
            color: '#00FF41',
            textShadow: '0 0 15px #00FF41aa',
            letterSpacing: '0.1em',
          }}
        >
          NR<span style={{ color: 'rgba(0,255,65,0.4)' }}>.KS</span>
        </motion.span>
      </button>

      {/* Desktop nav */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden md:flex">
        {NAV_LINKS.map((link) => (
          <NavItem
            key={link.hash}
            link={link}
            isActive={activeSection === link.hash}
            onClick={() => handleNav(link.hash)}
          />
        ))}
      </div>

      {/* Hamburger */}
      <button
        id="nav-menu-toggle"
        className="flex md:hidden flex-col gap-1.5 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', padding: '4px' }}
        aria-label="Toggle navigation"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{
              rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
              y: menuOpen && i === 0 ? 9 : menuOpen && i === 2 ? -9 : 0,
              opacity: menuOpen && i === 1 ? 0 : 1,
            }}
            style={{
              display: 'block', width: 22, height: 2,
              background: '#00FF41', borderRadius: 2,
              boxShadow: '0 0 6px #00FF41',
            }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed', top: '70px', left: 0, right: 0,
              background: 'rgba(0,0,0,0.96)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(0,255,65,0.15)',
              padding: '1.5rem 2rem',
              display: 'flex', flexDirection: 'column', gap: '1.25rem',
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.hash}
                id={link.id}
                onClick={() => handleNav(link.hash)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  textAlign: 'left', padding: 0,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.875rem',
                  letterSpacing: '0.15em',
                  color: activeSection === link.hash ? '#00FF41' : 'rgba(224,255,224,0.55)',
                  transition: 'color 0.2s',
                }}
              >
                {activeSection === link.hash ? '> ' : '  '}{link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

function NavItem({
  link,
  isActive,
  onClick,
}: {
  link: typeof NAV_LINKS[0]
  isActive: boolean
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      id={link.id}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        position: 'relative',
      }}
    >
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.75rem',
        letterSpacing: '0.15em',
        color: isActive ? '#00FF41' : hovered ? '#00FF41' : 'rgba(224,255,224,0.5)',
        textShadow: isActive || hovered ? '0 0 10px #00FF41aa' : 'none',
        transition: 'all 0.25s ease',
        display: 'block',
      }}>
        {link.label}
      </span>

      {/* Active underline */}
      {isActive && (
        <motion.div
          layoutId="nav-underline"
          style={{
            position: 'absolute', bottom: -4, left: 0, right: 0,
            height: 1, background: '#00FF41',
            boxShadow: '0 0 6px #00FF41',
          }}
        />
      )}
    </button>
  )
}
