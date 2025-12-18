import { Link } from 'react-router-dom'
import {
    Shield, Heart, Users, Lock, BookOpen, Brain,
    ArrowRight, Sparkles, Eye, AlertTriangle, School,
    Building, HandHeart, CheckCircle
} from 'lucide-react'
import './Home.css'

const Home = () => {
    const problems = [
        {
            icon: <AlertTriangle size={32} />,
            title: 'Lack of Safe Education',
            description: 'Many teens lack access to accurate, age-appropriate health information in safe environments.',
        },
        {
            icon: <Eye size={32} />,
            title: 'Fear of Judgment',
            description: 'Stigma prevents young people from asking questions or seeking help about sensitive topics.',
        },
        {
            icon: <Brain size={32} />,
            title: 'Misinformation',
            description: 'Without reliable sources, myths and false information spread, causing confusion and harm.',
        },
    ]

    const solutions = [
        {
            icon: <Lock size={32} />,
            title: 'Anonymous Access',
            description: 'No personal data required. Complete privacy from start to finish.',
            color: 'primary',
        },
        {
            icon: <BookOpen size={32} />,
            title: 'Age-Appropriate Content',
            description: 'Information tailored to different age groups for safe, relevant learning.',
            color: 'secondary',
        },
        {
            icon: <Shield size={32} />,
            title: 'No Diagnosis',
            description: 'Educational awareness only — we never replace professional medical advice.',
            color: 'accent',
        },
    ]

    const audiences = [
        { icon: <Users size={24} />, label: 'Teens', description: 'Ages 10-18' },
        { icon: <School size={24} />, label: 'Schools & Colleges', description: 'Educational institutions' },
        { icon: <Building size={24} />, label: 'NGOs', description: 'Awareness programs' },
        { icon: <HandHeart size={24} />, label: 'Parents', description: 'Supportive guides' },
    ]

    const features = [
        'Symptom Awareness Chatbot',
        'Anonymous Q&A Community',
        'Myth vs Fact Explorer',
        'AI-Powered Insights',
        'Emergency Resources',
        'Parent Guides',
    ]

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero bg-gradient-hero">
                <div className="hero-content container">
                    <div className="hero-badge animate-fadeInDown">
                        <Sparkles size={14} />
                        <span>Privacy-First Health Education</span>
                    </div>

                    <h1 className="hero-title animate-fadeInUp">
                        Safe & Anonymous
                        <span className="gradient-text"> Health Awareness </span>
                        for Teens
                    </h1>

                    <p className="hero-subtitle animate-fadeInUp stagger-1">
                        Breaking taboos with science, empathy, and privacy.
                        No judgment, no tracking — just trusted information.
                    </p>

                    <div className="hero-actions animate-fadeInUp stagger-2">
                        <Link to="/login" className="btn btn-primary btn-lg">
                            <Lock size={20} />
                            Continue Anonymously
                        </Link>
                        <Link to="/about" className="btn btn-outline btn-lg">
                            Learn More
                            <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="hero-trust animate-fadeInUp stagger-3">
                        <div className="trust-item">
                            <CheckCircle size={16} />
                            <span>No personal data collected</span>
                        </div>
                        <div className="trust-item">
                            <CheckCircle size={16} />
                            <span>100% anonymous</span>
                        </div>
                        <div className="trust-item">
                            <CheckCircle size={16} />
                            <span>Age-appropriate content</span>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="hero-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </section>

            {/* Why This Exists Section */}
            <section className="section section-problems">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">The Problem</span>
                        <h2 className="section-title">Why This Exists</h2>
                        <p className="section-subtitle">
                            Millions of teens face barriers to accessing reliable health information
                        </p>
                    </div>

                    <div className="problems-grid">
                        {problems.map((problem, index) => (
                            <div
                                key={index}
                                className="problem-card glass-card animate-fadeInUp"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="problem-icon">{problem.icon}</div>
                                <h3 className="problem-title">{problem.title}</h3>
                                <p className="problem-description">{problem.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How We Help Section */}
            <section className="section section-solutions">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge badge-secondary">Our Approach</span>
                        <h2 className="section-title">How We Help</h2>
                        <p className="section-subtitle">
                            A safe, ethical, and scalable solution for health awareness
                        </p>
                    </div>

                    <div className="solutions-grid">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className={`solution-card solution-${solution.color} animate-fadeInUp`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="solution-icon">{solution.icon}</div>
                                <h3 className="solution-title">{solution.title}</h3>
                                <p className="solution-description">{solution.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Who It's For Section */}
            <section className="section section-audience">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Who Benefits</span>
                        <h2 className="section-title">Who It's For</h2>
                        <p className="section-subtitle">
                            Designed for anyone seeking safe health education
                        </p>
                    </div>

                    <div className="audience-grid">
                        {audiences.map((audience, index) => (
                            <div
                                key={index}
                                className="audience-card glass-card animate-fadeInUp"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="audience-icon">{audience.icon}</div>
                                <h4 className="audience-label">{audience.label}</h4>
                                <p className="audience-description">{audience.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Preview Section */}
            <section className="section section-features">
                <div className="container">
                    <div className="features-content glass-card-static">
                        <div className="features-text">
                            <span className="section-badge">Features</span>
                            <h2 className="section-title">Everything You Need</h2>
                            <p className="section-subtitle">
                                Comprehensive tools for health awareness and education
                            </p>
                            <ul className="features-list">
                                {features.map((feature, index) => (
                                    <li key={index} className="feature-item">
                                        <CheckCircle size={18} className="feature-check" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/login" className="btn btn-primary btn-lg">
                                Get Started Free
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section section-cta bg-gradient-hero">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">
                            Ready to access trusted health information?
                        </h2>
                        <p className="cta-subtitle">
                            Start your journey anonymously. No sign-up required.
                        </p>
                        <div className="cta-actions">
                            <Link to="/login" className="btn btn-primary btn-lg">
                                <Lock size={20} />
                                Continue Anonymously
                            </Link>
                            <Link to="/contact" className="btn btn-outline btn-lg">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
