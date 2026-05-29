import { useRef } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { FaCommentDots, FaFileDownload } from 'react-icons/fa'
import resumePDF from '../assets/munishwar_kathi resume.pdf.pdf'

function TiltCard({ children, className }) {
    const cardRef = useRef(null)

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -5
        const rotateY = ((x - centerX) / centerX) * 5
        cardRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    }

    const handleMouseLeave = () => {
        cardRef.current.style.transform = 'rotateX(0) rotateY(0)'
    }

    return (
        <div
            ref={cardRef}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: 'preserve-3d', transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)' }}
        >
            {children}
        </div>
    )
}

export default function About() {
    const scrollTo = (e, href) => {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
    }

    return (
        <section className="about" id="about">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// about me</span>
                        <h2 className="section-title">
                            Get To Know <span className="gradient-text">Me</span>
                        </h2>
                        <p className="section-desc">
                            Here's a little introduction about myself, my journey, and what drives me.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="about-grid">
                    <ScrollReveal direction="left" delay={0.1}>
                        <div className="about-image-wrapper">
                            <TiltCard className="about-image-card">
                                <img
                                    src="https://image2url.com/r2/default/images/1771933912117-49a00eee-76ef-40ad-baa2-c2f40250c98d.png"
                                    alt="Kathi Munishwar Reddy"
                                    onError={(e) => {
                                        e.target.style.display = 'none'
                                        const placeholder = document.createElement('div')
                                        placeholder.style.cssText =
                                            'width:100%;height:450px;background:linear-gradient(135deg,#6c63ff,#00d4ff);display:flex;align-items:center;justify-content:center;font-family:Outfit,sans-serif;font-size:5rem;font-weight:800;color:white;'
                                        placeholder.textContent = 'MR'
                                        e.target.parentElement.insertBefore(placeholder, e.target)
                                    }}
                                />
                                <div className="about-image-decoration"></div>
                            </TiltCard>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="about-info">
                            <h3>
                                I'm <span className="gradient-text">Kathi Munishwar Reddy</span>
                            </h3>
                            <p>
                                Aspiring AI/ML Engineer & 3rd-Year B.Tech Student 🎓 at{' '}
                                <strong>Parul University, Vadodara</strong>. Passionate about Artificial Intelligence
                                and Machine Learning, I specialize in Python and hands-on model development. I enjoy
                                applying data-driven approaches to design practical solutions.
                            </p>
                            <p>
                                Currently expanding my knowledge in <strong>MLOps</strong> to strengthen my
                                understanding of scalable AI systems. My goal is to build a strong career as an
                                AI/ML Engineer and contribute to innovative projects that drive real-world impact.
                                
                            </p>

                            <div className="about-details">
                                {[
                                    { icon: '📍', label: 'Location', value: 'Vadodara, India' },
                                    { icon: '💼', label: 'Experience', value: 'ML & AI Intern' },
                                    { icon: '🎓', label: 'Education', value: 'B.Tech AI — Parul Univ.' },
                                    { icon: '🌐', label: 'Languages', value: 'English, Telugu, Hindi' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        className="about-detail"
                                        whileHover={{ x: 5, z: 10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="detail-icon">{item.icon}</div>
                                        <div className="detail-text">
                                            <div className="detail-label">{item.label}</div>
                                            <div className="detail-value">{item.value}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="about-buttons">
                                <a href="#contact" className="btn btn-primary" onClick={(e) => scrollTo(e, '#contact')}>
                                    <FaCommentDots /> Let's Connect
                                </a>
                                <a href={resumePDF} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                                    <FaFileDownload /> View Resume
                                </a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
