import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MouseState } from '@/hooks/useMouse'

interface ParticleFieldProps {
  mouse: React.MutableRefObject<MouseState>
  count?: number
}

const vertexShader = `
  attribute float size;
  attribute float brightness;
  varying float vBrightness;
  uniform float uTime;
  uniform float uMouseX;
  uniform float uMouseY;

  void main() {
    vBrightness = brightness;
    vec3 pos = position;

    // Subtle breathing motion
    float wave = sin(uTime * 0.5 + pos.x * 0.3 + pos.y * 0.2) * 0.05;
    pos.y += wave;

    // Mouse repulsion
    vec2 mouseWorld = vec2(uMouseX * 12.0, uMouseY * 8.0);
    vec2 d = pos.xy - mouseWorld;
    float dist = length(d);
    if (dist < 3.0) {
      float force = (3.0 - dist) / 3.0;
      pos.xy += normalize(d) * force * 0.8;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  varying float vBrightness;

  void main() {
    // Circular particle
    vec2 center = gl_PointCoord - 0.5;
    float dist = length(center);
    if (dist > 0.5) discard;

    // Soft glow edge
    float alpha = smoothstep(0.5, 0.1, dist) * vBrightness;

    // Neon green color with glow
    vec3 color = mix(
      vec3(0.0, 0.6, 0.25),   // dim green
      vec3(0.0, 1.0, 0.255),  // #00FF41
      vBrightness
    );

    gl_FragColor = vec4(color, alpha * 0.75);
  }
`

export default function ParticleField({ mouse, count = 800 }: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null)
  const timeRef = useRef(0)

  const { positions, sizes, brightnesses } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const brightnesses = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
      sizes[i] = Math.random() * 2.5 + 0.5
      brightnesses[i] = Math.random() * 0.7 + 0.15
    }

    return { positions, sizes, brightnesses }
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouseX: { value: 0 },
    uMouseY: { value: 0 },
  }), [])

  useFrame((_, delta) => {
    timeRef.current += delta
    uniforms.uTime.value = timeRef.current
    uniforms.uMouseX.value += (mouse.current.x - uniforms.uMouseX.value) * 0.05
    uniforms.uMouseY.value += (mouse.current.y - uniforms.uMouseY.value) * 0.05
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-brightness"
          args={[brightnesses, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
