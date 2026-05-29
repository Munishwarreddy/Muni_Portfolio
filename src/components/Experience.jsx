import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const experiences = [
    {
        date: 'Aug 2025 — Present',
        title: 'Open Source Contributor',
        company: 'Open Source Connect (Part-time)',
        description:
            'Contributing to open source projects, collaborating with developers worldwide, and building community-driven software.',
    },
    {
        date: 'Jul 2025 — Present',
        title: 'Machine Learning Intern',
        company: 'Future Interns',
        description:
            'Working on real-world ML projects, building and training models, and applying data-driven approaches to solve practical problems.',
    },
    {
        date: 'Jul 2025 — Present',
        title: 'Artificial Intelligence Developer Intern',
        company: 'Future Intern',
        description:
            'Developing AI-powered solutions, exploring AI agents, and implementing intelligent systems for real-world applications.',
    },
    {
        date: '2025',
        title: 'Frontend Web Development Intern',
        company: 'ApexPlanet Software Pvt Ltd',
        description:
            'Built responsive web apps with HTML5, CSS3 & JavaScript. Created 3D animated UI components, interactive forms, and a productivity web app.',
    },
    {
        date: '2023 — 2027',
        title: 'Bachelor of Technology (B.Tech)',
        company: 'Parul University, Vadodara — Artificial Intelligence',
        description:
            'Pursuing B.Tech in Artificial Intelligence with focus on Machine Learning, Deep Learning, Python, Java, Data Structures & Algorithms, and MLOps.',
    },
    {
        date: '2025',
        title: 'KisanMithra Project',
        company: 'Independent Development',
        description:
            'Designed and developed a JavaScript-based platform to help farmers with agricultural data access and crop management tools.',
    },
]

export default function Experience() {
    return (
        <section className="experience" id="experience">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// my journey</span>
                        <h2 className="section-title">
                            Experience & <span className="gradient-text">Education</span>
                        </h2>
                        <p className="section-desc">My professional journey and academic milestones.</p>
                    </div>
                </ScrollReveal>

                <div className="timeline">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 50, rotateX: 8 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
                            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-card">
                                <div className="timeline-date">{exp.date}</div>
                                <h3>{exp.title}</h3>
                                <h4>{exp.company}</h4>
                                <p>{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
