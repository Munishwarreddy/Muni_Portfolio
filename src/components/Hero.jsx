import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaRocket, FaPaperPlane } from 'react-icons/fa'

const roles = [
    'Aspiring AI/ML Engineer 🤖',
    'Machine Learning Enthusiast 🧠',
    
    'AI Agents Builder 🚀',
]

function useTypingEffect(words, speed = 80, pauseTime = 2200) {
    const [text, setText] = useState('')
    const wordIndex = useRef(0)
    const charIndex = useRef(0)
    const isDeleting = useRef(false)

    useEffect(() => {
        const type = () => {
            const currentWord = words[wordIndex.current]
            if (isDeleting.current) {
                setText(currentWord.substring(0, charIndex.current - 1))
                charIndex.current--
            } else {
                setText(currentWord.substring(0, charIndex.current + 1))
                charIndex.current++
            }

            let typeSpeed = isDeleting.current ? speed / 2 : speed

            if (!isDeleting.current && charIndex.current === currentWord.length) {
                typeSpeed = pauseTime
                isDeleting.current = true
            } else if (isDeleting.current && charIndex.current === 0) {
                isDeleting.current = false
                wordIndex.current = (wordIndex.current + 1) % words.length
                typeSpeed = 400
            }

            return setTimeout(type, typeSpeed)
        }

        const timeout = type()
        return () => clearTimeout(timeout)
    }, [words, speed, pauseTime])

    return text
}

function CountUp({ target, duration = 2000 }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const started = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true
                    const step = target / (duration / 16)
                    let current = 0
                    const interval = setInterval(() => {
                        current += step
                        if (current >= target) {
                            setCount(target)
                            clearInterval(interval)
                        } else {
                            setCount(Math.floor(current))
                        }
                    }, 16)
                }
            },
            { threshold: 0.5 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [target, duration])

    return <span ref={ref}>{count}+</span>
}

export default function Hero() {
    const typedText = useTypingEffect(roles)

    const scrollTo = (e, href) => {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) {
            window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
        }
    }

    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <motion.div
                    className="hero-badge"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="dot"></span>
                    Available for opportunities
                </motion.div>

                <motion.p
                    className="hero-greeting"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    Hello, I'm
                </motion.p>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="name-3d">Munishwar Reddy</span>
                </motion.h1>

                <motion.div
                    className="hero-typing"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <span>{typedText}</span>
                    <span className="typing-cursor"></span>
                </motion.div>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    Aspiring AI/ML Engineer passionate about building scalable AI systems, hands-on model
                    development, and creating innovative solutions that drive real-world impact.
                </motion.p>

                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <a href="#projects" className="btn btn-primary" onClick={(e) => scrollTo(e, '#projects')}>
                        <FaRocket /> View My Work
                    </a>
                    <a href="#contact" className="btn btn-secondary" onClick={(e) => scrollTo(e, '#contact')}>
                        <FaPaperPlane /> Get In Touch
                    </a>
                </motion.div>

                <motion.div
                    className="hero-stats"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <div className="hero-stat">
                        <div className="stat-number">
                            <CountUp target={6} />
                        </div>
                        <div className="stat-label">Projects</div>
                    </div>
                    <div className="hero-stat">
                        <div className="stat-number">
                            <CountUp target={10} />
                        </div>
                        <div className="stat-label">Technologies</div>
                    </div>
                    <div className="hero-stat">
                        <div className="stat-number">
                            <CountUp target={3} />
                        </div>
                        <div className="stat-label">Internships</div>
                    </div>
                </motion.div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="scroll-mouse"></div>
                SCROLL
            </div>
        </section>
    )
}
