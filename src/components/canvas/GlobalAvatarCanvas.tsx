import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MouseState } from '@/hooks/useMouse'

/* ─── Scroll-reactive rotating avatar for the fixed sidebar ─── */
function ScrollAvatar({ mouse }: { mouse: React.MutableRefObject<MouseState> }) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current || !headRef.current) return

    // Continuous Y rotation driven by scroll progress (0 → 4π = 2 full turns)
    const targetRotY = scrollRef.current * Math.PI * 4
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 3 * delta

    // Floating bob
    groupRef.current.position.y = Math.sin(Date.now() * 0.0009) * 0.08

    // Head tracks mouse
    const mx = -mouse.current.y * 0.5
    const my = mouse.current.x * 0.6
    headRef.current.rotation.x += (mx - headRef.current.rotation.x) * 7 * delta
    headRef.current.rotation.y += (my - headRef.current.rotation.y) * 7 * delta

    // Eye pulse
    if (leftEyeRef.current && rightEyeRef.current) {
      const pulse = (Math.sin(Date.now() * 0.003) + 1) * 0.5
      const green = new THREE.Color(0, 0.5 + pulse * 0.5, 0.255)
      ;(leftEyeRef.current.material as THREE.MeshBasicMaterial).color = green
      ;(rightEyeRef.current.material as THREE.MeshBasicMaterial).color = green
    }

    // Spin rings
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 1.2
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.9
  })

  return (
    <group ref={groupRef}>
      {/* Outer orbit rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.1, 0.012, 8, 60]} />
        <meshBasicMaterial color="#00FF41" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 4, Math.PI / 4]}>
        <torusGeometry args={[1.3, 0.007, 8, 60]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.3} />
      </mesh>

      {/* Head */}
      <group ref={headRef}>
        <mesh>
          <icosahedronGeometry args={[0.65, 1]} />
          <meshStandardMaterial color="#030303" emissive="#001508" emissiveIntensity={0.5} roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.66, 1]} />
          <meshBasicMaterial color="#00FF41" wireframe transparent opacity={0.12} />
        </mesh>

        {/* Eyes */}
        <group position={[-0.18, 0.04, 0.62]}>
          <mesh ref={leftEyeRef}>
            <planeGeometry args={[0.16, 0.055]} />
            <meshBasicMaterial color="#00FF41" />
          </mesh>
          <mesh position={[0, 0, -0.004]}>
            <planeGeometry args={[0.22, 0.09]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.12} />
          </mesh>
        </group>
        <group position={[0.18, 0.04, 0.62]}>
          <mesh ref={rightEyeRef}>
            <planeGeometry args={[0.16, 0.055]} />
            <meshBasicMaterial color="#00FF41" />
          </mesh>
          <mesh position={[0, 0, -0.004]}>
            <planeGeometry args={[0.22, 0.09]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.12} />
          </mesh>
        </group>

        {/* Mouth lines */}
        {[-0.06, -0.11, -0.16].map((y, i) => (
          <mesh key={i} position={[0, y, 0.63]}>
            <planeGeometry args={[0.22 - i * 0.03, 0.009]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.45 - i * 0.1} />
          </mesh>
        ))}

        {/* Antenna */}
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.007, 0.022, 0.22, 6]} />
          <meshBasicMaterial color="#00FF41" />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshBasicMaterial color="#00FF41" />
        </mesh>
      </group>

      <pointLight color="#00FF41" intensity={1.0} distance={4} decay={2} />
    </group>
  )
}

interface GlobalAvatarCanvasProps {
  mouse: React.MutableRefObject<MouseState>
}

export default function GlobalAvatarCanvas({ mouse }: GlobalAvatarCanvasProps) {
  return (
    <div
      style={{
        position: 'fixed',
        right: '1.25rem',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 130,
        height: 200,
        zIndex: 500,
        pointerEvents: 'none',
      }}
      className="hidden lg:block"
    >
      {/* Subtle frame */}
      <div style={{
        position: 'absolute',
        inset: 0,
        border: '1px solid rgba(0,255,65,0.1)',
        borderRadius: 8,
        background: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(6px)',
        pointerEvents: 'none',
      }} />
      {/* Corner accents */}
      {[
        { top: 0, left: 0, borderTop: '1px solid rgba(0,255,65,0.4)', borderLeft: '1px solid rgba(0,255,65,0.4)', borderRadius: '8px 0 0 0' },
        { bottom: 0, right: 0, borderBottom: '1px solid rgba(0,255,65,0.4)', borderRight: '1px solid rgba(0,255,65,0.4)', borderRadius: '0 0 8px 0' },
      ].map((s, i) => (
        <span key={i} style={{ position: 'absolute', width: 14, height: 14, ...s }} />
      ))}

      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent', borderRadius: 8 }}
      >
        <ambientLight color="#00FF41" intensity={0.06} />
        <pointLight color="#00FF41" position={[2, 2, 2]} intensity={1.2} distance={10} />
        <ScrollAvatar mouse={mouse} />
      </Canvas>

      {/* Scroll progress label */}
      <div style={{
        position: 'absolute',
        bottom: -20,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: 'JetBrains Mono',
        fontSize: '0.55rem',
        color: 'rgba(0,255,65,0.35)',
        letterSpacing: '0.1em',
      }}>
        SCROLL ↓
      </div>
    </div>
  )
}
