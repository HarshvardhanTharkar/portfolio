import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import LoadingSpinner from './components/LoadingSpinner'

// Code splitting for below-fold sections
const About = lazy(() => import('./sections/About'))
const Experience = lazy(() => import('./sections/Experience'))
const Projects = lazy(() => import('./sections/Projects'))
const DevOps = lazy(() => import('./sections/DevOps'))
const Skills = lazy(() => import('./sections/Skills'))
const Achievements = lazy(() => import('./sections/Achievements'))
const Contact = lazy(() => import('./sections/Contact'))

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<LoadingSpinner />}>
          <About />
          <Experience />
          <Projects />
          <DevOps />
          <Skills />
          <Achievements />
          <Contact />
        </Suspense>
      </main>
    </div>
  )
}
