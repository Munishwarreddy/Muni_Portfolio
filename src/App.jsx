import { useState, useEffect, Suspense, Component } from 'react'
import Background3D from './components/Background3D'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function Loader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`} id="loader">
      <div className="loader-content">
        <div className="loader-spinner"></div>
        <div className="loader-text">Loading Portfolio...</div>
      </div>
    </div>
  )
}

function CursorGlow() {
  useEffect(() => {
    if (window.innerWidth <= 768) return

    const cursorGlow = document.createElement('div')
    cursorGlow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(108, 99, 255, 0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s;
    `
    document.body.appendChild(cursorGlow)

    const handleMouseMove = (e) => {
      cursorGlow.style.left = e.clientX + 'px'
      cursorGlow.style.top = e.clientY + 'px'
    }

    document.addEventListener('mousemove', handleMouseMove)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      if (cursorGlow.parentElement) {
        document.body.removeChild(cursorGlow)
      }
    }
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <Loader />
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Background3D />
        </Suspense>
      </ErrorBoundary>
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </>
  )
}
