import { Link } from 'react-router-dom'
import {
    Bot, MessageCircle, TrendingUp, Zap,
    Phone, Users, Building, ChevronRight,
    Shield, Heart
} from 'lucide-react'
import './Dashboard.css'

const Dashboard = () => {
    const features = [
        {
            id: 'chatbot',
            icon: <Bot size={28} />,
            title: 'Symptom Awareness',
            subtitle: 'AI-Powered Chatbot',
            description: 'Get guided health awareness through interactive conversations',
            path: '/chatbot',
            color: 'primary',
            badge: 'Most Popular',
        },
        {
            id: 'qa',
            icon: <MessageCircle size={28} />,
            title: 'Ask a Question',
            subtitle: 'Anonymous Q&A',
            description: 'Ask questions anonymously and get community answers',
            path: '/qa',
            color: 'secondary',
            badge: null,
        },
        {
            id: 'myths',
            icon: <Zap size={28} />,
            title: 'Myth vs Fact',
            subtitle: 'Bust Common Myths',
            description: 'Separate truth from fiction with evidence-based facts',
            path: '/myths',
            color: 'accent',
            badge: null,
        },
        {
            id: 'insights',
            icon: <TrendingUp size={28} />,
            title: 'AI Insights',
            subtitle: 'Weekly Trends',
            description: 'Discover common concerns and trending health topics',
            path: '/insights',
            color: 'purple',
            badge: 'New',
        },
        {
            id: 'emergency',
            icon: <Phone size={28} />,
            title: 'Emergency Help',
            subtitle: 'Get Immediate Support',
            description: 'Access helplines and emergency resources instantly',
            path: '/emergency',
            color: 'danger',
            badge: null,
        },
        {
            id: 'institution',
            icon: <Building size={28} />,
            title: 'Institution Mode',
            subtitle: 'For Schools & NGOs',
            description: 'Special access for educational institutions',
            path: '/institution',
            color: 'blue',
            badge: null,
        },
    ]

    const quickStats = [
        { label: 'Anonymous Users', value: '10K+', icon: <Shield size={20} /> },
        { label: 'Questions Answered', value: '5K+', icon: <MessageCircle size={20} /> },
        { label: 'Myths Busted', value: '100+', icon: <Zap size={20} /> },
    ]

    return (
        <div className="dashboard">
            <div className="dashboard-container container">
                {/* Header */}
                <div className="dashboard-header animate-fadeInDown">
                    <div className="dashboard-welcome">
                        <h1 className="dashboard-title">
                            Welcome to <span className="gradient-text">SafeHealth</span>
                        </h1>
                        <p className="dashboard-subtitle">
                            Your safe space for health awareness. Explore our features below.
                        </p>
                    </div>

                    {/* Quick Stats */}
                    <div className="dashboard-stats">
                        {quickStats.map((stat, index) => (
                            <div key={index} className="stat-card glass-card-static">
                                <span className="stat-icon">{stat.icon}</span>
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <Link
                            key={feature.id}
                            to={feature.path}
                            className={`feature-card feature-${feature.color} animate-fadeInUp`}
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            {feature.badge && (
                                <span className={`feature-badge badge-${feature.color}`}>
                                    {feature.badge}
                                </span>
                            )}

                            <div className="feature-icon">{feature.icon}</div>

                            <div className="feature-content">
                                <span className="feature-subtitle">{feature.subtitle}</span>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>

                            <div className="feature-action">
                                <span>Explore</span>
                                <ChevronRight size={18} />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Safety Notice */}
                <div className="safety-notice glass-card-static animate-fadeInUp">
                    <div className="notice-icon">
                        <Heart size={24} />
                    </div>
                    <div className="notice-content">
                        <h4 className="notice-title">Your Safety Matters</h4>
                        <p className="notice-text">
                            This platform provides educational awareness only, not medical diagnosis.
                            If you're experiencing a health emergency, please seek professional help immediately.
                        </p>
                    </div>
                    <Link to="/emergency" className="btn btn-outline btn-sm">
                        Emergency Resources
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
