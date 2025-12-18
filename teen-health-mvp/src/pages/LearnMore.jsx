import { Link } from 'react-router-dom'
import {
    Heart, ArrowLeft, Shield, Target,
    Users, Globe, Lightbulb, CheckCircle,
    ArrowRight, Sparkles
} from 'lucide-react'
import './LearnMore.css'

const LearnMore = () => {
    const problems = [
        {
            stat: '23%',
            description: 'of girls in India are unaware of menstruation before their first period',
        },
        {
            stat: '71%',
            description: 'of adolescents feel uncomfortable discussing health concerns with parents',
        },
        {
            stat: '50M+',
            description: 'teens lack access to accurate, age-appropriate health education',
        },
    ]

    const approaches = [
        {
            icon: <Shield size={28} />,
            title: 'Privacy First',
            description: 'Anonymous access means teens can learn without fear of judgment or exposure. No personal data is ever collected.',
        },
        {
            icon: <Heart size={28} />,
            title: 'Empathy Driven',
            description: 'Our content acknowledges the emotional reality of growing up. We meet teens where they are.',
        },
        {
            icon: <Lightbulb size={28} />,
            title: 'Evidence Based',
            description: 'All information is reviewed for accuracy and appropriateness. We bust myths with science.',
        },
        {
            icon: <Globe size={28} />,
            title: 'Culturally Aware',
            description: 'Designed with Indian context in mind, addressing local taboos and cultural sensitivities.',
        },
    ]

    const beneficiaries = [
        { group: 'Teenagers', description: 'Safe, anonymous access to health information' },
        { group: 'Parents', description: 'Resources to support their children without surveillance' },
        { group: 'Educators', description: 'Tools to supplement classroom health education' },
        { group: 'Healthcare', description: 'Reduced stigma leads to earlier professional consultation' },
        { group: 'Communities', description: 'Better informed youth make healthier choices' },
    ]

    return (
        <div className="about-page">
            <div className="about-container container">
                {/* Header */}
                <div className="about-header">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Home</span>
                    </Link>

                    <div className="header-content">
                        <h1 className="page-title">About SafeHealth</h1>
                        <p className="page-subtitle">
                            Our mission is to break taboos and provide safe, anonymous health awareness for every teen
                        </p>
                    </div>
                </div>

                {/* Origin Story */}
                <section className="section">
                    <div className="story-card glass-card-static">
                        <div className="story-icon">
                            <Sparkles size={32} />
                        </div>
                        <h2>Why We Built This</h2>
                        <p>
                            In India, millions of teenagers navigate puberty, health concerns, and emotional
                            changes without access to reliable information. Cultural taboos prevent open
                            conversations, while misinformation fills the gap.
                        </p>
                        <p>
                            We created SafeHealth because every teen deserves accurate, age-appropriate
                            health information without fear of judgment. No one should feel alone or
                            ashamed when asking questions about their own body.
                        </p>
                    </div>
                </section>

                {/* The Problem */}
                <section className="section">
                    <h2 className="section-title">The Problem in India</h2>
                    <div className="stats-grid">
                        {problems.map((problem, index) => (
                            <div key={index} className="stat-card glass-card">
                                <span className="stat-number">{problem.stat}</span>
                                <p className="stat-description">{problem.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Our Approach */}
                <section className="section">
                    <h2 className="section-title">Our Approach</h2>
                    <div className="approach-grid">
                        {approaches.map((approach, index) => (
                            <div key={index} className="approach-card glass-card">
                                <div className="approach-icon">{approach.icon}</div>
                                <h3 className="approach-title">{approach.title}</h3>
                                <p className="approach-description">{approach.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Who Benefits */}
                <section className="section">
                    <h2 className="section-title">Who Benefits</h2>
                    <div className="beneficiaries-list glass-card-static">
                        {beneficiaries.map((item, index) => (
                            <div key={index} className="beneficiary-item">
                                <div className="beneficiary-header">
                                    <CheckCircle size={20} />
                                    <h4>{item.group}</h4>
                                </div>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Values */}
                <section className="section">
                    <div className="values-card glass-card-static">
                        <h2>Our Values</h2>
                        <div className="values-grid">
                            <div className="value-item">
                                <strong>🔒 Privacy</strong>
                                <span>Your data belongs to you alone</span>
                            </div>
                            <div className="value-item">
                                <strong>❤️ Empathy</strong>
                                <span>No judgment, only understanding</span>
                            </div>
                            <div className="value-item">
                                <strong>📚 Education</strong>
                                <span>Awareness, not diagnosis</span>
                            </div>
                            <div className="value-item">
                                <strong>🌱 Growth</strong>
                                <span>Supporting healthy development</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="about-cta">
                    <h3>Ready to explore?</h3>
                    <p>Start your journey to better health awareness today.</p>
                    <Link to="/login" className="btn btn-primary btn-lg">
                        Get Started
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LearnMore
