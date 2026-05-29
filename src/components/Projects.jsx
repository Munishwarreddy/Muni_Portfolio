import { useRef } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import { FaGithub } from 'react-icons/fa'

const projects = [
    {
        title: 'KisanMithra — Farmer\'s Friend 🌾',
        description:
            'A comprehensive platform designed to empower farmers with real-time agricultural information, weather updates, market prices, and crop management tools. Built with JavaScript for a seamless user experience.',
        tags: ['JavaScript', 'Full Stack', 'Agriculture'],
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
        github: 'https://github.com/Munishwarreddy/kisanMithra',
        featured: true,
    },
    {
        title: 'Productivity Web App 📋',
        description:
            'A dual-feature pastel-themed app with a 3D contact form and interactive to-do list. Features animated gradients, responsive layout, and DOM manipulation for real-time interactivity.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
        github: 'https://github.com/Munishwarreddy/Apex-Task2',
        featured: false,
    },
    {
        title: 'APEX — Internship Task 1 🚀',
        description:
            'My first internship project at ApexPlanet, showcasing foundational web development skills using HTML, CSS, and JavaScript with clean code structure and responsive design.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
        github: 'https://github.com/Munishwarreddy/APEX',
        featured: false,
    },
    {
        title: 'APEX — Task 3 🎯',
        description:
            'Advanced front-end project building on the internship learning track — demonstrating mastery of front-end technologies, animations, and modern web design patterns.',
        tags: ['HTML', 'Advanced CSS'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
        github: 'https://github.com/Munishwarreddy/Apex-Task3',
        featured: false,
    },
]

function ProjectCard({ project }) {
    const cardRef = useRef(null)

    const handleMouseMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -8
        const rotateY = ((x - centerX) / centerX) * 8
        cardRef.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`
    }

    const handleMouseLeave = () => {
        if (cardRef.current) {
            cardRef.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)'
        }
    }

    return (
        <div
            ref={cardRef}
            className={`project-card ${project.featured ? 'featured' : ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: 'preserve-3d', transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)' }}
        >
            <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-image-overlay">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-overlay-btn"
                        aria-label="Source Code"
                    >
                        <FaGithub />
                    </a>
                </div>
            </div>
            <div className="project-info">
                <div className="project-tags">
                    {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">
                            {tag}
                        </span>
                    ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                    >
                        <FaGithub /> Source Code
                    </a>
                </div>
            </div>
        </div>
    )
}

export default function Projects() {
    return (
        <section className="projects" id="projects">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// my projects</span>
                        <h2 className="section-title">
                            Featured <span className="gradient-text">Work</span>
                        </h2>
                        <p className="section-desc">
                            A showcase of real-world projects I've built, from interactive web apps to farmer
                            platforms.
                        </p>
                    </div>
                </ScrollReveal>

                <StaggerContainer className="projects-grid" staggerDelay={0.15}>
                    {projects.map((project, i) => (
                        <StaggerItem key={i}>
                            <ProjectCard project={project} />
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}
