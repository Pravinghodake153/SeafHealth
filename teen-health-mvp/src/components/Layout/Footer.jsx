import { Link } from 'react-router-dom'
import { Heart, Shield, Mail, ExternalLink } from 'lucide-react'
import './Footer.css'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        product: [
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Chatbot', path: '/chatbot' },
            { label: 'Q&A Forum', path: '/qa' },
            { label: 'Myth vs Fact', path: '/myths' },
        ],
        resources: [
            { label: 'Emergency Help', path: '/emergency' },
            { label: 'Institutions', path: '/institution' },
            { label: 'AI Insights', path: '/insights' },
        ],
        company: [
            { label: 'About Us', path: '/about' },
            { label: 'Contact', path: '/contact' },
            { label: 'Privacy Policy', path: '/privacy' },
            { label: 'Terms of Use', path: '/terms' },
        ],
    }

    return (
        <footer className="footer">
            <div className="footer-container container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <Link to="/" className="brand-logo">
                            <div className="brand-icon">
                                <Heart size={24} />
                                <Shield size={16} className="shield-icon" />
                            </div>
                            <span className="brand-text">SafeHealth</span>
                        </Link>
                        <p className="brand-description">
                            Safe & anonymous health awareness for teens. Breaking taboos with science, empathy, and privacy.
                        </p>
                        <div className="brand-badge">
                            <Shield size={14} />
                            <span>Privacy First</span>
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div className="footer-links-group">
                        <h4 className="footer-title">Features</h4>
                        <ul className="footer-links">
                            {footerLinks.product.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-title">Resources</h4>
                        <ul className="footer-links">
                            {footerLinks.resources.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-title">Company</h4>
                        <ul className="footer-links">
                            {footerLinks.company.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p className="copyright">
                        © {currentYear} SafeHealth. Built with ❤️ for teen wellness.
                    </p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy" className="footer-bottom-link">Privacy</Link>
                        <span className="divider">•</span>
                        <Link to="/terms" className="footer-bottom-link">Terms</Link>
                        <span className="divider">•</span>
                        <Link to="/contact" className="footer-bottom-link">
                            <Mail size={14} />
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
