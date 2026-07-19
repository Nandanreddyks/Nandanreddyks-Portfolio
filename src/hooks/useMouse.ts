import { useEffect, useRef } from 'react'

export interface MouseState {
  x: number  // -1 to 1
  y: number  // -1 to 1
  vx: number // velocity x
  vy: number // velocity y
}

export function useMouse() {
  const mouse = useRef<MouseState>({ x: 0, y: 0, vx: 0, vy: 0 })
  const prev = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = -((e.clientY / window.innerHeight) * 2 - 1)
      mouse.current.vx = nx - prev.current.x
      mouse.current.vy = ny - prev.current.y
      mouse.current.x = nx
      mouse.current.y = ny
      prev.current = { x: nx, y: ny }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return mouse
}
