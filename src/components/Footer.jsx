import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

export default function Footer() {
    const scrollTo = (e, href) => {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) {
            window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
        }
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <a href="#hero" className="footer-logo" onClick={(e) => scrollTo(e, '#hero')}>
                        M.Reddy
                    </a>
                    <ul className="footer-links">
                        {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    onClick={(e) => scrollTo(e, `#${item.toLowerCase()}`)}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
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
                <div className="footer-bottom">
                    <p>
                        © 2026 Kathi Munishwar Reddy. Made with <span className="heart">❤️</span> and passion.
                    </p>
                </div>
            </div>
        </footer>
    )
}
