import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import ParticleField from '@/components/canvas/ParticleField'
import Avatar3D from '@/components/canvas/Avatar3D'
import TerminalText from '@/components/ui/TerminalText'
import GlitchButton from '@/components/ui/GlitchButton'
import type { MouseState } from '@/hooks/useMouse'

const TERMINAL_LINES = [
  'AI & Data Science Engineer',
  'B.E. CSE (Data Science) · PESCE, Mandya',
  'status: available for opportunities',
]

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

/* ── Low-contrast soft nebula background ── */
const nebulaVert = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const nebulaFrag = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
               mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v=0.0, a=0.5;
    for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.05; a*=0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv * 2.5;
    float t = uTime * 0.06;
    float n = fbm(uv + vec2(t*0.5, t*0.3));
    float n2 = fbm(uv - vec2(t*0.2, t*0.4) + n*0.5);

    // Very low-contrast palette — barely visible above black
    float density = n2 * n2 * 0.35;
    vec3 col = mix(vec3(0.0, 0.0, 0.0),
                   vec3(0.0, 0.08, 0.03),
                   density * 2.0);
    col = mix(col, vec3(0.0, 0.22, 0.07), pow(density, 4.0) * 0.8);

    // Strong vignette to keep edges truly black
    vec2 c = vUv - 0.5;
    float vig = 1.0 - dot(c,c) * 3.5;
    col *= clamp(vig, 0.0, 1.0);

    gl_FragColor = vec4(col, density * 0.45);
  }
`

function NebulaBackground() {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useRef({ uTime: { value: 0 } })
  useFrame((_, d) => { if (matRef.current) matRef.current.uniforms.uTime.value += d })
  return (
    <mesh position={[0, 0, -4]} scale={[26, 16, 1]}>
      <planeGeometry />
      <shaderMaterial
        ref={matRef}
        vertexShader={nebulaVert}
        fragmentShader={nebulaFrag}
        uniforms={uniforms.current}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

interface HomeProps {
  mouse: React.MutableRefObject<MouseState>
}

export default function Home({ mouse }: HomeProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* Shared full-bleed canvas: nebula bg + particles */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
          style={{ background: '#000000' }}
        >
          <PerformanceMonitor onDecline={() => {}}>
            <Suspense fallback={null}>
              <NebulaBackground />
              <ParticleField mouse={mouse} count={500} />
              <ambientLight intensity={0.04} />
            </Suspense>
          </PerformanceMonitor>
        </Canvas>
      </div>

      {/* Page content grid */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '6rem 2rem 4rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }}
        className="flex-col md:grid"
      >
        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(0,255,65,0.07)', border: '1px solid rgba(0,255,65,0.22)',
              borderRadius: '20px', padding: '0.3rem 0.9rem', marginBottom: '1.5rem',
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 7, height: 7, borderRadius: '50%', background: '#00FF41', display: 'inline-block', boxShadow: '0 0 6px #00FF41' }}
            />
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#00FF41', letterSpacing: '0.1em' }}>OPEN TO WORK</span>
          </motion.div>

          {/* Name — crystal clear */}
          <h1 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)',
            fontWeight: 900,
            lineHeight: 1.0,
            marginBottom: '0.6rem',
            letterSpacing: '-0.02em',
          }}>
            <span style={{
              color: '#ffffff',
              display: 'block',
              textShadow: '0 2px 20px rgba(255,255,255,0.1)',
            }}>
              NANDAN
            </span>
            <span style={{
              color: '#00FF41',
              display: 'block',
              textShadow: '0 0 25px #00FF41bb, 0 0 60px #00FF4155, 0 0 120px #00FF4522',
              WebkitTextStroke: '0.5px rgba(0,255,65,0.3)',
            }}>
              REDDY K S
            </span>
          </h1>

          {/* Terminal typing */}
          <div style={{ marginBottom: '2rem', minHeight: '5.5rem' }}>
            <TerminalText
              lines={TERMINAL_LINES}
              delay={0}
              typingSpeed={15}
              style={{ color: 'rgba(200,255,210,0.7)', fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)' } as React.CSSProperties}
            />
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <GlitchButton
              id="hero-view-projects"
              variant="primary"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
            </GlitchButton>
            <GlitchButton
              id="hero-download-resume"
              variant="secondary"
              href="/resumeeeee.pdf"
              download
              icon={<DownloadIcon />}
            >
              Download Resume
            </GlitchButton>
          </div>

          {/* Tech chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          >
            {['Python', 'React', 'FastAPI', 'Django', 'Scikit-learn', 'AI/ML'].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 + i * 0.07 }}
                style={{
                  fontFamily: 'JetBrains Mono', fontSize: '0.64rem',
                  color: 'rgba(0,255,65,0.65)', letterSpacing: '0.07em',
                  padding: '0.25rem 0.6rem',
                  border: '1px solid rgba(0,255,65,0.18)',
                  borderRadius: '3px', background: 'rgba(0,255,65,0.04)',
                }}
              >{t}</motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — 3D Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: 'clamp(300px, 45vw, 500px)', position: 'relative' }}
        >
          <div style={{
            position: 'absolute', inset: '10%',
            background: 'radial-gradient(ellipse at center, rgba(0,255,65,0.1) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(25px)',
          }} />

          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 55 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              <Avatar3D mouse={mouse} />
              <ambientLight color="#00FF41" intensity={0.08} />
              <pointLight color="#00FF41" position={[3, 3, 3]} intensity={1.5} distance={15} />
              <pointLight color="#10B981" position={[-3, -2, 2]} intensity={0.6} distance={10} />
            </Suspense>
          </Canvas>

          {/* Corner bracket frame */}
          {[
            { top: 0, left: 0, borderTop: '2px solid rgba(0,255,65,0.4)', borderLeft: '2px solid rgba(0,255,65,0.4)' },
            { top: 0, right: 0, borderTop: '2px solid rgba(0,255,65,0.4)', borderRight: '2px solid rgba(0,255,65,0.4)' },
            { bottom: 0, left: 0, borderBottom: '2px solid rgba(0,255,65,0.4)', borderLeft: '2px solid rgba(0,255,65,0.4)' },
            { bottom: 0, right: 0, borderBottom: '2px solid rgba(0,255,65,0.4)', borderRight: '2px solid rgba(0,255,65,0.4)' },
          ].map((s, i) => <span key={i} style={{ position: 'absolute', width: 28, height: 28, ...s }} />)}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 10,
        }}
      >
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.58rem', color: 'rgba(0,255,65,0.35)', letterSpacing: '0.2em' }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 20, height: 30, border: '1px solid rgba(0,255,65,0.22)', borderRadius: 10, display: 'flex', justifyContent: 'center', paddingTop: 4 }}
        >
          <div style={{ width: 3, height: 6, borderRadius: 2, background: '#00FF41', boxShadow: '0 0 6px #00FF41' }} />
        </motion.div>
      </motion.div>
    </main>
  )
}
