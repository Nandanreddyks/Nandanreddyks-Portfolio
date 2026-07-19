import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface TerminalTextProps {
  lines: string[]
  className?: string
  style?: React.CSSProperties
  delay?: number
  promptPrefix?: boolean
  typingSpeed?: number
}

export default function TerminalText({
  lines,
  className = '',
  style,
  delay = 0,
  promptPrefix = true,
  typingSpeed = 18,
}: TerminalTextProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      if (currentLine >= lines.length) return

      const line = lines[currentLine]
      if (currentChar < line.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayedLines((prev) => {
            const next = [...prev]
            next[currentLine] = (line.slice(0, currentChar + 1))
            return next
          })
          setCurrentChar((c) => c + 1)
        }, typingSpeed + Math.random() * 4)
      } else {
        // Move to next line instantly
        setTimeout(() => {
          setCurrentLine((l) => l + 1)
          setCurrentChar(0)
        }, 60)
      }
    }, delay * 1000)

    return () => {
      clearTimeout(startTimeout)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [currentLine, currentChar, lines, delay, typingSpeed])

  return (
    <div className={className} style={style}>
      {lines.map((_, lineIdx) => (
        <motion.div
          key={lineIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: lineIdx <= currentLine ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', alignItems: 'baseline', marginBottom: '0.25rem' }}
        >
          {promptPrefix && (
            <span style={{
              color: '#00FF41',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 'inherit',
              marginRight: '0.5rem',
              opacity: 0.6,
            }}>
              {lineIdx < currentLine ? '>' : lineIdx === currentLine ? '▶' : ' '}
            </span>
          )}
          <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            {displayedLines[lineIdx] || ''}
            {lineIdx === currentLine && (
              <span
                className="cursor-blink"
                style={{ color: '#00FF41', marginLeft: '1px' }}
              >
                █
              </span>
            )}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
