import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            const sections = document.querySelectorAll('section[id]')
            let current = ''
            sections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 150) {
                    current = section.getAttribute('id')
                }
            })
            setActiveSection(current)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (e, href) => {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) {
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 70
            window.scrollTo({ top: el.offsetTop - navHeight, behavior: 'smooth' })
        }
        setMenuOpen(false)
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="nav-container">
                <a href="#hero" className="nav-logo" onClick={(e) => scrollToSection(e, '#hero')}>
                    M<span>.</span>Reddy
                </a>
                <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className={activeSection === item.href.slice(1) ? 'active' : ''}
                                onClick={(e) => scrollToSection(e, item.href)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="#contact"
                            className="nav-cta"
                            onClick={(e) => scrollToSection(e, '#contact')}
                        >
                            Contact Me
                        </a>
                    </li>
                </ul>
                <button
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    )
}
