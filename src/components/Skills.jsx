import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const skillCategories = [
    {
        category: 'Core Focus',
        title: 'AI & Machine Learning',
        subtitle: 'Building intelligent systems & scalable ML pipelines',
        skills: ['Python', 'Machine Learning', 'Artificial Intelligence', 'MLOps', 'AI Agents'],
    },
    {
        category: 'Programming',
        title: 'Programming & DSA',
        subtitle: 'Problem-solving with strong language fundamentals',
        skills: ['Java', 'Python', 'DSA (Java & Python)', 'SQL', 'JavaScript (ES6+)'],
    },
    {
        category: 'Frontend',
        title: 'Web Development',
        subtitle: 'Responsive, animated & visually stunning web experiences',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', '3D Animations'],
    },
    {
        category: 'DevTools',
        title: 'Tools & Platforms',
        subtitle: 'Modern dev workflows & version control',
        skills: ['Git & GitHub', 'VS Code', 'Open Source', 'REST APIs'],
    },
]

export default function Skills() {
    return (
        <section className="skills" id="skills">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// my skills</span>
                        <h2 className="section-title">
                            Technologies & <span className="gradient-text">Tools</span>
                        </h2>
                        <p className="section-desc">
                            I specialize in modern web technologies to build stunning user experiences.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="timeline skills-tl">
                    {skillCategories.map((cat, i) => (
                        <motion.div
                            key={i}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 50, rotateX: 8 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] }}
                            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-card">
                                <div className="timeline-date">{cat.category}</div>
                                <h3>{cat.title}</h3>
                                <h4>{cat.subtitle}</h4>
                                <div className="skills-tags">
                                    {cat.skills.map((skill, j) => (
                                        <span key={j} className="skill-chip">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
