import { Link } from 'react-router-dom'
import {
    Building, ArrowLeft, School, Users,
    Tablet, Printer, BookOpen, CheckCircle,
    Globe, Shield, TrendingUp, Mail
} from 'lucide-react'
import './Institution.css'

const Institution = () => {
    const useCases = [
        {
            icon: <School size={32} />,
            title: 'Schools',
            description: 'Integrate health awareness into curriculum with age-appropriate content for different grade levels.',
            features: ['Class-wise content filtering', 'Teacher dashboards', 'Progress tracking'],
        },
        {
            icon: <Building size={32} />,
            title: 'Colleges',
            description: 'Provide confidential health resources for young adults navigating new responsibilities.',
            features: ['Campus-wide access', 'Counseling integration', 'Anonymous support'],
        },
        {
            icon: <Users size={32} />,
            title: 'NGOs',
            description: 'Extend reach to underserved communities with culturally sensitive content.',
            features: ['Multi-language support', 'Offline capabilities', 'Community workshops'],
        },
        {
            icon: <Globe size={32} />,
            title: 'Government Programs',
            description: 'Scale health education initiatives across districts and states.',
            features: ['Data analytics', 'Policy compliance', 'Impact reporting'],
        },
    ]

    const features = [
        {
            icon: <Users size={24} />,
            title: 'Shared Access Mode',
            description: 'Multiple users can access from the same device without individual logins.',
        },
        {
            icon: <Tablet size={24} />,
            title: 'Tablet & Kiosk Mode',
            description: 'Optimized interface for shared tablets and public kiosk installations.',
        },
        {
            icon: <Printer size={24} />,
            title: 'Printable Resources',
            description: 'AI-generated insights and fact sheets ready for printing and distribution.',
        },
        {
            icon: <BookOpen size={24} />,
            title: 'Workshop Materials',
            description: 'Structured content for facilitator-led group sessions and workshops.',
        },
    ]

    const benefits = [
        'Reach students who may not have personal devices',
        'Ensure age-appropriate content in educational settings',
        'Track aggregate engagement (no individual data)',
        'Supplement existing health education programs',
        'Provide resources for counselors and teachers',
        'Scale impact across multiple locations',
    ]

    return (
        <div className="institution-page">
            <div className="institution-container container">
                {/* Header */}
                <div className="institution-header">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-content">
                        <div className="header-badge">
                            <Building size={16} />
                            <span>Concept Preview</span>
                        </div>
                        <h1 className="page-title">Institution Mode</h1>
                        <p className="page-subtitle">
                            Designed for schools, colleges, NGOs, and government programs to scale health education
                        </p>
                    </div>
                </div>

                {/* Vision Statement */}
                <div className="vision-statement glass-card-static">
                    <TrendingUp size={32} />
                    <div>
                        <h3>Scaling Beyond Phones</h3>
                        <p>
                            Not every teen has a smartphone, but every community has schools, libraries, and
                            community centers. Institution Mode brings SafeHealth to shared spaces, ensuring
                            no one is left behind.
                        </p>
                    </div>
                </div>

                {/* Use Cases */}
                <section className="section">
                    <h2 className="section-title">Who Can Use This</h2>

                    <div className="usecases-grid">
                        {useCases.map((useCase, index) => (
                            <div key={index} className="usecase-card glass-card">
                                <div className="usecase-icon">{useCase.icon}</div>
                                <h3 className="usecase-title">{useCase.title}</h3>
                                <p className="usecase-description">{useCase.description}</p>
                                <ul className="usecase-features">
                                    {useCase.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <CheckCircle size={14} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Features */}
                <section className="section">
                    <h2 className="section-title">Key Features</h2>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-item glass-card-static">
                                <div className="feature-icon">{feature.icon}</div>
                                <div className="feature-content">
                                    <h4 className="feature-title">{feature.title}</h4>
                                    <p className="feature-description">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Benefits */}
                <section className="section">
                    <div className="benefits-card glass-card-static">
                        <h2>Why Institutions Choose SafeHealth</h2>
                        <div className="benefits-grid">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="benefit-item">
                                    <CheckCircle size={18} />
                                    <span>{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Privacy Note */}
                <div className="privacy-note glass-card-static">
                    <Shield size={24} />
                    <div>
                        <h4>Privacy in Shared Spaces</h4>
                        <p>
                            Even in institution mode, individual privacy is maintained. Sessions are not tracked
                            to individuals, and no personal data is collected. We provide aggregate insights only.
                        </p>
                    </div>
                </div>

                {/* CTA */}
                <div className="institution-cta">
                    <h3>Interested in Institution Mode?</h3>
                    <p>We're looking for pilot partners to help us build and refine this feature.</p>
                    <Link to="/contact" className="btn btn-primary btn-lg">
                        <Mail size={20} />
                        Get in Touch
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Institution
