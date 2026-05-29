import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import pythonCert from '../assets/Screenshot 2025-08-23 105138.png'
import dataScienceCert from '../assets/Screenshot 2026-05-25 093157.png'
import langchainCert from '../assets/Screenshot 2026-05-25 093249.png'
import azureCert from '../assets/Screenshot 2026-05-25 093425.png'
import sqlCert from '../assets/Screenshot 2026-05-25 093521.png'
import relianceCert from '../assets/Screenshot 2025-09-03 152445.png'
import oracleCert from '../assets/Screenshot 2025-09-03 110832.png'
import deloitteCert from '../assets/WhatsApp Image 2026-05-25 at 5.00.11 PM (1).jpeg'

const certs = [
    {
        icon: '🏢',
        title: 'Technology Job Simulation',
        issuer: 'Deloitte Australia',
        platform: 'Forage',
        platformColor: '#86efac',
        image: deloitteCert,
        detail: 'Virtual Experience Programme',
    },
    {
        icon: '🤖',
        title: 'Complete Data Science, Machine Learning, DL, NLP Bootcamp',
        issuer: 'Krish Naik · KRISHAI Technologies',
        platform: 'Udemy',
        platformColor: '#a78bfa',
        image: dataScienceCert,
    },
    {
        icon: '🧠',
        title: 'Machine Learning & Data Science with LangChain and LLMs',
        issuer: 'Tech Career World',
        platform: 'Udemy',
        platformColor: '#a78bfa',
        image: langchainCert,
    },
    {
        icon: '🐍',
        title: 'Basics of Python',
        issuer: 'Infosys Springboard',
        platform: 'Infosys',
        platformColor: '#38bdf8',
        image: pythonCert,
        detail: 'Course Completion Certificate',
    },
    {
        icon: '☁️',
        title: 'Machine Learning Pipelines with Azure ML Studio',
        issuer: 'Snehan Kekre · Coursera',
        platform: 'Coursera',
        platformColor: '#60a5fa',
        image: azureCert,
        detail: 'Project Certificate',
    },
    {
        icon: '🗄️',
        title: 'SQL Bootcamp',
        issuer: 'LetsUpgrade · NSDC · ITM Edutech · GDG MAD',
        platform: 'LetsUpgrade',
        platformColor: '#fb923c',
        image: sqlCert,
    },
    {
        icon: '🔴',
        title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
        issuer: 'Oracle University',
        platform: 'Oracle',
        platformColor: '#f87171',
        image: oracleCert,
    },
    {
        icon: '⚡',
        title: 'AI-Machine Learning Engineer Certificate Course',
        issuer: 'Reliance Foundation Skilling Academy',
        platform: 'Reliance',
        platformColor: '#10b981',
        image: relianceCert,
    },
]

export default function Certifications() {
    return (
        <section className="certifications" id="certifications">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// achievements</span>
                        <h2 className="section-title">
                            Certifications &amp; <span className="gradient-text">Awards</span>
                        </h2>
                        <p className="section-desc">
                            Professional certifications and recognitions earned across top platforms.
                        </p>
                    </div>
                </ScrollReveal>

                <StaggerContainer className="cert-grid" staggerDelay={0.08}>
                    {certs.map((cert, i) => (
                        <StaggerItem key={i}>
                            <div className="cert-card">
                                {/* Glowing top border strip */}
                                <div
                                    className="cert-top-strip"
                                    style={{ background: `linear-gradient(90deg, ${cert.platformColor}, ${cert.platformColor}66)` }}
                                />

                                {/* Certificate Image */}
                                {cert.image && (
                                    <div className="cert-image-container">
                                        <img 
                                            src={cert.image} 
                                            alt={`${cert.title} certificate`}
                                            className="cert-image"
                                        />
                                    </div>
                                )}

                                {/* Platform badge + icon row */}
                                <div className="cert-header-row">
                                    <div className="cert-icon">{cert.icon}</div>
                                    <span
                                        className="cert-platform-badge"
                                        style={{
                                            color: cert.platformColor,
                                            borderColor: cert.platformColor + '55',
                                            background: cert.platformColor + '18',
                                        }}
                                    >
                                        {cert.platform}
                                    </span>
                                </div>

                                <h3 className="cert-title">{cert.title}</h3>
                                <div className="cert-issuer">{cert.issuer}</div>

                                <div className="cert-footer">
                                    <span className="cert-date">📅 {cert.date}</span>
                                    {cert.detail && (
                                        <span className="cert-detail">{cert.detail}</span>
                                    )}
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}
