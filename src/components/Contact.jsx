import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { FaGithub, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa'

export default function Contact() {
    const [formStatus, setFormStatus] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        setFormStatus('')

        const formData = new FormData(e.target)
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
        }

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (res.ok) {
                setFormStatus('success')
                e.target.reset()
                setTimeout(() => setFormStatus(''), 4000)
            } else {
                const err = await res.json()
                setFormStatus('error')
                console.error(err.error)
                setTimeout(() => setFormStatus(''), 4000)
            }
        } catch {
            setFormStatus('error')
            setTimeout(() => setFormStatus(''), 4000)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <section className="contact" id="contact">
            <div className="container">
                <ScrollReveal>
                    <div className="section-header">
                        <span className="section-subtitle">// get in touch</span>
                        <h2 className="section-title">
                            Let's Work <span className="gradient-text">Together</span>
                        </h2>
                        <p className="section-desc">
                            Have an exciting project? Let's talk! I'm always open to new opportunities and
                            collaborations.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="contact-grid">
                    <ScrollReveal direction="left" delay={0.1}>
                        <div className="contact-info">
                            <h3>
                                Let's connect and create something <span className="gradient-text">amazing</span>.
                            </h3>
                            <p>
                                Whether you have a project in mind, want to collaborate, or just say hello — my
                                inbox is always open. I'll get back to you as soon as possible!
                            </p>

                            <div className="contact-methods">
                                <a href="mailto:munishwarreddy@gmail.com" className="contact-method">
                                    <div className="contact-method-icon">📧</div>
                                    <div className="contact-method-text">
                                        <div className="method-label">Email</div>
                                        <div className="method-value">munishwarreddy@gmail.com</div>
                                    </div>
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/kathi-munishwar-ba2934327/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-method"
                                >
                                    <div className="contact-method-icon">💼</div>
                                    <div className="contact-method-text">
                                        <div className="method-label">LinkedIn</div>
                                        <div className="method-value">Kathi Munishwar</div>
                                    </div>
                                </a>
                                <a
                                    href="https://github.com/Munishwarreddy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-method"
                                >
                                    <div className="contact-method-icon">🐙</div>
                                    <div className="contact-method-text">
                                        <div className="method-label">GitHub</div>
                                        <div className="method-value">Munishwarreddy</div>
                                    </div>
                                </a>
                            </div>

                            <div className="social-links">
                                <a
                                    href="https://github.com/Munishwarreddy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    aria-label="GitHub"
                                >
                                    <FaGithub />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/kathi-munishwar-ba2934327/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedinIn />
                                </a>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="contact-form-wrapper">
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Your Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="Project Collaboration"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell me about your project..."
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-submit"
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        formStatus === 'success' ? (
                                            <>✅ Sent!</>
                                        ) : (
                                            <>⏳ Sending...</>
                                        )
                                    ) : (
                                        <>
                                            <FaPaperPlane /> Send Message
                                        </>
                                    )}
                                </button>
                                {formStatus === 'success' && (
                                    <motion.div
                                        className="form-status show"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        ✅ Message sent successfully! I'll get back to you soon.
                                    </motion.div>
                                )}
                                {formStatus === 'error' && (
                                    <motion.div
                                        className="form-status error show"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        ❌ Failed to send. Please email me directly at munishwarreddy@gmail.com
                                    </motion.div>
                                )}
                            </form>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
