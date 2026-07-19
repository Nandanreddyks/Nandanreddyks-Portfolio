import { Suspense, lazy } from 'react'
import Navbar from '@/components/layout/Navbar'
import LenisProvider from '@/components/layout/LenisProvider'
import GlobalAvatarCanvas from '@/components/canvas/GlobalAvatarCanvas'
import { useMouse } from '@/hooks/useMouse'

const Home      = lazy(() => import('@/pages/Home'))
const About     = lazy(() => import('@/pages/About'))
const Education = lazy(() => import('@/pages/Education'))
const Projects  = lazy(() => import('@/pages/Projects'))
const Contact   = lazy(() => import('@/pages/Contact'))

function SectionFallback() {
  return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 32, height: 32, border: '2px solid rgba(0,255,65,0.3)', borderTop: '2px solid #00FF41', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    </div>
  )
}

function SinglePage() {
  const mouse = useMouse()

  return (
    <>
      {/* Global fixed scroll-reactive avatar */}
      <GlobalAvatarCanvas mouse={mouse} />

      {/* All sections stacked — one long scroll */}
      <section id="home">
        <Suspense fallback={<SectionFallback />}>
          <Home mouse={mouse} />
        </Suspense>
      </section>

      <section id="about">
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
      </section>

      <section id="education">
        <Suspense fallback={<SectionFallback />}>
          <Education />
        </Suspense>
      </section>

      <section id="projects">
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
      </section>

      <section id="contact">
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </section>
    </>
  )
}

export default function App() {
  return (
    <LenisProvider>
      <div className="scanlines">
        <Navbar />
        <SinglePage />
      </div>
    </LenisProvider>
  )
}
