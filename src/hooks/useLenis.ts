import { useEffect, useRef, useState } from 'react'

export function useLenisScroll() {
  const scrollY = useRef(0)
  const progress = useRef(0)
  const velocity = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const maxScroll = doc.scrollHeight - doc.clientHeight
      scrollY.current = window.scrollY
      progress.current = maxScroll > 0 ? window.scrollY / maxScroll : 0
      setScrollProgress(progress.current)
    }

    let lastY = window.scrollY
    const velocityTracker = setInterval(() => {
      velocity.current = window.scrollY - lastY
      lastY = window.scrollY
    }, 50)

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(velocityTracker)
    }
  }, [])

  return { scrollY, progress, velocity, scrollProgress }
}
