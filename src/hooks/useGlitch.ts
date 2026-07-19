import { useCallback, useRef, useState } from 'react'

const CHARS = '01アイウエオカキクケコ!@#$%^&*><[]{}|'

export function useGlitch() {
  const [displayText, setDisplayText] = useState('')
  const rafRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const iterRef = useRef(0)

  const scramble = useCallback((originalText: string) => {
    const totalFrames = 20
    iterRef.current = 0

    const tick = () => {
      const progress = iterRef.current / totalFrames
      const revealUpTo = Math.floor(progress * originalText.length)

      const result = originalText
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < revealUpTo) return char
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      setDisplayText(result)
      iterRef.current++

      if (iterRef.current <= totalFrames) {
        rafRef.current = setTimeout(tick, 35)
      } else {
        setDisplayText(originalText)
      }
    }

    if (rafRef.current) clearTimeout(rafRef.current)
    tick()
  }, [])

  const reset = useCallback((text: string) => {
    if (rafRef.current) clearTimeout(rafRef.current)
    setDisplayText(text)
  }, [])

  return { displayText, scramble, reset }
}
