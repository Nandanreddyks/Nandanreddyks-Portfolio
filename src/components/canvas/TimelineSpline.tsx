import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface TimelineSplineProps {
  scrollProgress: number
  nodes: { label: string; year: string; description: string }[]
}

export default function TimelineSpline({ scrollProgress, nodes }: TimelineSplineProps) {
  const cameraTargetRef = useRef(new THREE.Vector3(0, 0, 5))
  const particleRefs = useRef<(THREE.Points | null)[]>([])

  // Create the spline path going downward
  const splineCurve = useMemo(() => {
    const points = nodes.map((_, i) =>
      new THREE.Vector3(
        Math.sin(i * 0.8) * 1.5,
        -i * 3.5,
        Math.cos(i * 0.8) * 0.5
      )
    )
    return new THREE.CatmullRomCurve3(points)
  }, [nodes])

  const splinePoints = useMemo(() =>
    splineCurve.getPoints(200), [splineCurve])

  const tubeGeometry = useMemo(() =>
    new THREE.TubeGeometry(splineCurve, 200, 0.012, 8, false),
    [splineCurve])

  const nodePositions = useMemo(() =>
    nodes.map((_, i) => new THREE.Vector3(
      Math.sin(i * 0.8) * 1.5,
      -i * 3.5,
      Math.cos(i * 0.8) * 0.5
    )), [nodes])

  // Particle systems per node
  const particleGeometries = useMemo(() =>
    nodes.map(() => {
      const count = 60
      const pos = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const r = Math.random() * 0.5
        pos[i * 3] = Math.cos(angle) * r
        pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5
        pos[i * 3 + 2] = Math.sin(angle) * r
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      return geo
    }), [nodes])

  useFrame(({ camera }) => {
    // Camera scrubs through the spline based on scroll
    const t = Math.min(scrollProgress * 1.2, 0.99)
    const camPos = splineCurve.getPoint(t)
    const lookAt = splineCurve.getPoint(Math.min(t + 0.05, 0.99))

    camera.position.lerp(
      new THREE.Vector3(camPos.x + 2, camPos.y + 1, camPos.z + 5),
      0.05
    )
    cameraTargetRef.current.lerp(lookAt, 0.05)
    camera.lookAt(cameraTargetRef.current)
  })

  return (
    <group>
      {/* Main spline tube */}
      <mesh geometry={tubeGeometry}>
        <meshBasicMaterial color="#00FF41" transparent opacity={0.4} />
      </mesh>

      {/* Glow tube (larger, more transparent) */}
      <mesh geometry={new THREE.TubeGeometry(splineCurve, 200, 0.04, 8, false)}>
        <meshBasicMaterial color="#00FF41" transparent opacity={0.05} />
      </mesh>

      {/* Spline dots */}
      {splinePoints.filter((_, i) => i % 10 === 0).map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.015, 4, 4]} />
          <meshBasicMaterial color="#00FF41" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Timeline nodes */}
      {nodePositions.map((pos, i) => {
        const t = i / Math.max(nodes.length - 1, 1)
        const isActive = scrollProgress > t - 0.15 && scrollProgress < t + 0.15
        const isPast = scrollProgress > t

        return (
          <group key={i} position={pos}>
            {/* Node sphere */}
            <mesh>
              <sphereGeometry args={[isActive ? 0.22 : 0.15, 16, 16]} />
              <meshStandardMaterial
                color={isPast ? '#00FF41' : '#030a03'}
                emissive="#00FF41"
                emissiveIntensity={isActive ? 2 : isPast ? 0.8 : 0.1}
                roughness={0.1}
                metalness={0.9}
              />
            </mesh>

            {/* Active node glow ring */}
            {isActive && (
              <>
                <mesh>
                  <torusGeometry args={[0.4, 0.015, 8, 40]} />
                  <meshBasicMaterial color="#00FF41" transparent opacity={0.8} />
                </mesh>
                <mesh>
                  <torusGeometry args={[0.6, 0.008, 8, 40]} />
                  <meshBasicMaterial color="#00FF41" transparent opacity={0.4} />
                </mesh>
              </>
            )}

            {/* Node particles */}
            <points
              ref={(el) => { particleRefs.current[i] = el }}
              geometry={particleGeometries[i]}
            >
              <pointsMaterial
                color="#00FF41"
                size={0.04}
                transparent
                opacity={isActive ? 0.9 : 0.2}
                sizeAttenuation
              />
            </points>

            {/* Connecting dot on spine */}
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
            </mesh>
          </group>
        )
      })}

      {/* Ambient neon lights */}
      <ambientLight color="#001a08" intensity={0.5} />
      <pointLight color="#00FF41" position={[0, 5, 5]} intensity={0.8} distance={20} />
      <pointLight color="#00FF41" position={[0, -15, 5]} intensity={0.8} distance={20} />
    </group>
  )
}
