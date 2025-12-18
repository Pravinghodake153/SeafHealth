import { Link } from 'react-router-dom'
import { ArrowLeft, FileText, AlertTriangle, CheckCircle, Phone } from 'lucide-react'
import './Terms.css'

const Terms = () => {
    const keyPoints = [
        {
            icon: '📚',
            title: 'Educational Purpose Only',
            description: 'This platform provides health awareness and education. It is not a substitute for professional medical advice, diagnosis, or treatment.',
        },
        {
            icon: '🏥',
            title: 'Not a Medical Service',
            description: 'SafeHealth does not provide medical diagnoses. Always consult qualified healthcare professionals for medical concerns.',
        },
        {
            icon: '🚑',
            title: 'Emergency Situations',
            description: 'In case of medical emergency, call emergency services (112) or visit your nearest hospital immediately.',
        },
        {
            icon: '👤',
            title: 'User Responsibility',
            description: 'Users are responsible for how they use the information provided. We encourage consulting professionals for personal health decisions.',
        },
    ]

    const terms = [
        {
            title: 'Acceptance of Terms',
            content: 'By accessing and using SafeHealth, you agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree with any part of these terms, please do not use our platform.',
        },
        {
            title: 'Nature of Content',
            content: 'All content on SafeHealth is for educational and informational purposes only. The information provided should not be used for self-diagnosis or self-treatment. Content is age-filtered based on user selection but is not a substitute for guidance from qualified professionals.',
        },
        {
            title: 'No Medical Advice',
            content: 'SafeHealth does not provide medical advice, diagnosis, or treatment recommendations. The chatbot and Q&A features provide general awareness information only. Any health-related decisions should be made in consultation with qualified healthcare providers.',
        },
        {
            title: 'User Conduct',
            content: 'Users agree to use the platform responsibly and not to post harmful, offensive, or misleading content in community features. We reserve the right to moderate or remove content that violates community guidelines.',
        },
        {
            title: 'Intellectual Property',
            content: 'All content, design, and functionality of SafeHealth are protected by intellectual property laws. Users may not copy, modify, or distribute platform content without permission.',
        },
        {
            title: 'Limitation of Liability',
            content: 'SafeHealth and its creators shall not be liable for any direct, indirect, or consequential damages arising from the use of this platform or reliance on its content. Users access and use the platform at their own risk.',
        },
        {
            title: 'Changes to Terms',
            content: 'We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.',
        },
    ]

    return (
        <div className="terms-page">
            <div className="terms-container container">
                {/* Header */}
                <div className="terms-header">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Home</span>
                    </Link>

                    <div className="header-content">
                        <div className="header-icon">
                            <FileText size={40} />
                        </div>
                        <h1 className="page-title">Terms of Use & Disclaimer</h1>
                        <p className="page-subtitle">
                            Please read these terms carefully before using SafeHealth
                        </p>
                        <p className="last-updated">Last updated: December 2024</p>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="important-notice">
                    <AlertTriangle size={24} />
                    <div>
                        <h3>Important Disclaimer</h3>
                        <p>
                            SafeHealth is an educational platform only. It does NOT provide medical advice,
                            diagnosis, or treatment. For any health concerns, please consult a qualified
                            healthcare professional.
                        </p>
                    </div>
                </div>

                {/* Key Points */}
                <section className="section">
                    <h2 className="section-title">Key Points to Remember</h2>
                    <div className="key-points-grid">
                        {keyPoints.map((point, index) => (
                            <div key={index} className="key-point-card glass-card">
                                <span className="point-icon">{point.icon}</span>
                                <h3>{point.title}</h3>
                                <p>{point.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Full Terms */}
                <section className="section">
                    <h2 className="section-title">Full Terms of Use</h2>
                    <div className="terms-list">
                        {terms.map((term, index) => (
                            <div key={index} className="term-item glass-card-static">
                                <h3>
                                    <span className="term-number">{index + 1}.</span>
                                    {term.title}
                                </h3>
                                <p>{term.content}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Emergency Box */}
                <div className="emergency-box glass-card-static">
                    <Phone size={24} />
                    <div>
                        <h3>In Case of Emergency</h3>
                        <p>
                            If you or someone you know is experiencing a medical emergency or crisis:
                        </p>
                        <ul>
                            <li>Call <strong>112</strong> (Emergency Services)</li>
                            <li>Visit your nearest hospital</li>
                            <li>Contact a trusted adult or guardian</li>
                        </ul>
                        <Link to="/emergency" className="btn btn-outline btn-sm">
                            View Emergency Resources
                        </Link>
                    </div>
                </div>

                {/* Agreement */}
                <div className="agreement-box">
                    <CheckCircle size={20} />
                    <p>
                        By using SafeHealth, you acknowledge that you have read, understood, and agree
                        to be bound by these Terms of Use and our <Link to="/privacy">Privacy Policy</Link>.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Terms
