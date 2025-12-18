import { Link } from 'react-router-dom'
import {
    Phone, ArrowLeft, AlertTriangle, ExternalLink,
    Heart, MessageCircle, Shield, Clock,
    MapPin, Stethoscope, Brain
} from 'lucide-react'
import './Emergency.css'

const Emergency = () => {
    const helplines = [
        {
            name: 'iCall - Psychosocial Helpline',
            number: '9152987821',
            description: 'Professional counseling support for mental health concerns',
            icon: <Brain size={24} />,
            available: 'Mon-Sat, 8am-10pm',
        },
        {
            name: 'Vandrevala Foundation',
            number: '1860-2662-345',
            description: 'Free 24/7 emotional support and crisis intervention',
            icon: <Heart size={24} />,
            available: '24/7',
        },
        {
            name: 'NIMHANS Helpline',
            number: '080-46110007',
            description: 'National mental health institute helpline',
            icon: <Stethoscope size={24} />,
            available: '24/7',
        },
        {
            name: 'Childline India',
            number: '1098',
            description: 'For children in need of care and protection',
            icon: <Shield size={24} />,
            available: '24/7',
        },
    ]

    const warningGigns = [
        'Persistent feelings of sadness or hopelessness lasting more than 2 weeks',
        'Thoughts of self-harm or suicide',
        'Severe anxiety affecting daily activities',
        'Sudden changes in eating or sleeping patterns',
        'Withdrawal from friends and activities you used to enjoy',
        'Unexplained physical symptoms that don\'t improve',
    ]

    const resources = [
        {
            name: 'MindPeers',
            url: 'https://mindpeers.co',
            description: 'Online therapy and mental health support',
        },
        {
            name: 'YourDOST',
            url: 'https://yourdost.com',
            description: 'Emotional wellness platform',
        },
        {
            name: 'Therapize India',
            url: 'https://therapizeindia.com',
            description: 'Directory of mental health professionals',
        },
    ]

    return (
        <div className="emergency-page">
            <div className="emergency-container container">
                {/* Header */}
                <div className="emergency-header">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-content">
                        <h1 className="page-title">Emergency & Help</h1>
                        <p className="page-subtitle">
                            Access helplines and emergency resources when you need support
                        </p>
                    </div>
                </div>

                {/* Urgent Notice */}
                <div className="urgent-notice">
                    <AlertTriangle size={24} />
                    <div className="notice-content">
                        <h3>Need immediate help?</h3>
                        <p>If you or someone you know is in immediate danger, please call emergency services (112) or go to your nearest hospital.</p>
                    </div>
                </div>

                {/* Helplines */}
                <section className="section">
                    <h2 className="section-title">
                        <Phone size={24} />
                        Helpline Numbers
                    </h2>

                    <div className="helplines-grid">
                        {helplines.map((helpline, index) => (
                            <div key={index} className="helpline-card glass-card">
                                <div className="helpline-icon">{helpline.icon}</div>
                                <div className="helpline-info">
                                    <h3 className="helpline-name">{helpline.name}</h3>
                                    <p className="helpline-description">{helpline.description}</p>
                                    <div className="helpline-meta">
                                        <span className="helpline-time">
                                            <Clock size={14} />
                                            {helpline.available}
                                        </span>
                                    </div>
                                </div>
                                <a
                                    href={`tel:${helpline.number}`}
                                    className="btn btn-primary helpline-call"
                                >
                                    <Phone size={18} />
                                    {helpline.number}
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Warning Signs */}
                <section className="section">
                    <h2 className="section-title warning-title">
                        <AlertTriangle size={24} />
                        When to Seek Help
                    </h2>

                    <div className="warning-signs glass-card-static">
                        <p className="warning-intro">
                            It's important to recognize when you or someone else might need professional support.
                            Consider reaching out if you experience:
                        </p>
                        <ul className="warning-list">
                            {warningGigns.map((sign, index) => (
                                <li key={index} className="warning-item">
                                    <span className="warning-dot"></span>
                                    <span>{sign}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="warning-note">
                            <Heart size={18} />
                            <p>
                                <strong>Remember:</strong> Seeking help is a sign of strength, not weakness.
                                You are not alone, and support is available.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Resources */}
                <section className="section">
                    <h2 className="section-title">
                        <ExternalLink size={24} />
                        Trusted Resources
                    </h2>

                    <div className="resources-grid">
                        {resources.map((resource, index) => (
                            <a
                                key={index}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-card glass-card"
                            >
                                <div className="resource-info">
                                    <h3 className="resource-name">{resource.name}</h3>
                                    <p className="resource-description">{resource.description}</p>
                                </div>
                                <ExternalLink size={18} className="resource-icon" />
                            </a>
                        ))}
                    </div>
                </section>

                {/* Bottom Message */}
                <div className="bottom-message glass-card-static">
                    <Shield size={24} />
                    <div>
                        <h4>Your privacy is protected</h4>
                        <p>
                            All resources listed here are reputable organizations. We do not share any
                            information about your visits to this page or any calls you make.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Emergency
