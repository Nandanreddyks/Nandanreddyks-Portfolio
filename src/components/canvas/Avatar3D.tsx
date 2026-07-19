import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MouseState } from '@/hooks/useMouse'

interface Avatar3DProps {
  mouse: React.MutableRefObject<MouseState>
}

// Procedural geometric avatar — abstract cyberpunk head form
// with eye-tracking via cursor mouse state
export default function Avatar3D({ mouse }: Avatar3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!headRef.current) return

    // High-sensitivity head rotation toward cursor
    const targetX = -mouse.current.y * 0.6
    const targetY = mouse.current.x * 0.75
    headRef.current.rotation.x += (targetX - headRef.current.rotation.x) * 8 * delta
    headRef.current.rotation.y += (targetY - headRef.current.rotation.y) * 8 * delta

    // Floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.12
      groupRef.current.rotation.y += delta * 0.05
    }

    // Eye glow pulse
    if (leftEyeRef.current && rightEyeRef.current) {
      const pulse = (Math.sin(Date.now() * 0.003) + 1) * 0.5
      const mat = leftEyeRef.current.material as THREE.MeshBasicMaterial
      const mat2 = rightEyeRef.current.material as THREE.MeshBasicMaterial
      const green = new THREE.Color(0, 1 * (0.5 + pulse * 0.5), 0.255)
      mat.color = green
      mat2.color = green
    }

    // Spinning rings
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.8
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.6
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer orbit rings */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.8, 0.012, 8, 80]} />
        <meshBasicMaterial color="#00FF41" transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 4, Math.PI / 3]}>
        <torusGeometry args={[2.1, 0.008, 8, 80]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.2} />
      </mesh>

      {/* Head group — rotates to follow mouse */}
      <group ref={headRef}>
        {/* Main head — icosahedron for cyber look */}
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color="#050505"
            emissive="#001a0a"
            emissiveIntensity={0.4}
            wireframe={false}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>

        {/* Wire overlay */}
        <mesh>
          <icosahedronGeometry args={[0.86, 1]} />
          <meshBasicMaterial
            color="#00FF41"
            wireframe
            transparent
            opacity={0.15}
          />
        </mesh>

        {/* Face plate */}
        <mesh position={[0, 0, 0.82]}>
          <planeGeometry args={[0.9, 0.6]} />
          <meshStandardMaterial
            color="#030303"
            emissive="#001a0a"
            emissiveIntensity={0.3}
            roughness={0.05}
            metalness={0.95}
          />
        </mesh>

        {/* Left Eye */}
        <group position={[-0.22, 0.05, 0.84]}>
          <mesh ref={leftEyeRef}>
            <planeGeometry args={[0.2, 0.07]} />
            <meshBasicMaterial color="#00FF41" />
          </mesh>
          {/* Eye glow */}
          <mesh position={[0, 0, -0.005]}>
            <planeGeometry args={[0.28, 0.12]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.15} />
          </mesh>
        </group>

        {/* Right Eye */}
        <group position={[0.22, 0.05, 0.84]}>
          <mesh ref={rightEyeRef}>
            <planeGeometry args={[0.2, 0.07]} />
            <meshBasicMaterial color="#00FF41" />
          </mesh>
          <mesh position={[0, 0, -0.005]}>
            <planeGeometry args={[0.28, 0.12]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.15} />
          </mesh>
        </group>

        {/* Mouth grid lines */}
        {[-0.08, -0.14, -0.2].map((y, i) => (
          <mesh key={i} position={[0, y, 0.84]}>
            <planeGeometry args={[0.3 - i * 0.04, 0.012]} />
            <meshBasicMaterial color="#00FF41" transparent opacity={0.5 - i * 0.12} />
          </mesh>
        ))}

        {/* Antenna / crown element */}
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.01, 0.03, 0.3, 6]} />
          <meshBasicMaterial color="#00FF41" />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#00FF41" />
        </mesh>

        {/* Chin accent */}
        <mesh position={[0, -0.8, 0.5]}>
          <boxGeometry args={[0.25, 0.06, 0.06]} />
          <meshBasicMaterial color="#00FF41" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Ambient glow point */}
      <pointLight color="#00FF41" intensity={1.2} distance={4} decay={2} />
    </group>
  )
}
