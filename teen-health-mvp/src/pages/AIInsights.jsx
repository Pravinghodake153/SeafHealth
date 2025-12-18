import { Link } from 'react-router-dom'
import {
    TrendingUp, Brain, ArrowLeft, Info,
    BarChart3, PieChart, Activity, Users,
    Sparkles, Shield, AlertCircle
} from 'lucide-react'
import './AIInsights.css'

const AIInsights = () => {
    const topConcerns = [
        { topic: 'Body Changes & Puberty', percentage: 34, trend: 'up' },
        { topic: 'Emotional Well-being', percentage: 28, trend: 'up' },
        { topic: 'Skin & Hygiene', percentage: 18, trend: 'stable' },
        { topic: 'Nutrition & Diet', percentage: 12, trend: 'down' },
        { topic: 'Sleep & Energy', percentage: 8, trend: 'up' },
    ]

    const commonThemes = [
        {
            title: 'Normalizing Body Changes',
            description: 'Many teens are seeking reassurance that their physical changes are normal and healthy.',
            icon: <Activity size={24} />,
            color: 'primary',
        },
        {
            title: 'Emotional Support',
            description: 'Questions about managing stress, anxiety, and mood swings are increasingly common.',
            icon: <Brain size={24} />,
            color: 'secondary',
        },
        {
            title: 'Privacy Concerns',
            description: 'Teens value anonymous platforms to ask sensitive questions without judgment.',
            icon: <Shield size={24} />,
            color: 'accent',
        },
    ]

    const misunderstoodTopics = [
        'Acne is caused by dirty skin (False - it\'s hormonal)',
        'Growth spurts happen at the same age for everyone (False)',
        'Mood swings mean something is wrong (False - they\'re normal)',
        'Skipping meals helps control weight (False - harmful practice)',
        'Sweating is a sign of poor hygiene (False - it\'s natural)',
    ]

    const weeklyStats = [
        { label: 'Questions Analyzed', value: '2,847', icon: <BarChart3 size={20} /> },
        { label: 'Common Topics', value: '15', icon: <PieChart size={20} /> },
        { label: 'Users Helped', value: '1.2K', icon: <Users size={20} /> },
    ]

    return (
        <div className="insights-page">
            <div className="insights-container container">
                {/* Header */}
                <div className="insights-header">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-content">
                        <div className="header-badge">
                            <Sparkles size={16} />
                            <span>AI-Powered</span>
                        </div>
                        <h1 className="page-title">Weekly Insights</h1>
                        <p className="page-subtitle">
                            Discover trending health topics and common concerns from our anonymous community
                        </p>
                    </div>
                </div>

                {/* AI Disclosure */}
                <div className="ai-disclosure glass-card-static">
                    <Info size={20} />
                    <div className="disclosure-content">
                        <strong>How we use AI:</strong>
                        <span>AI is used only for summarization and pattern detection — never for medical advice.
                            All insights are aggregated and anonymized.</span>
                    </div>
                </div>

                {/* Weekly Stats */}
                <div className="weekly-stats">
                    {weeklyStats.map((stat, index) => (
                        <div key={index} className="stat-card glass-card">
                            <span className="stat-icon">{stat.icon}</span>
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="insights-grid">
                    {/* Top Concerns */}
                    <div className="insights-section glass-card-static">
                        <div className="section-header">
                            <TrendingUp size={24} className="section-icon" />
                            <h2 className="section-title">Top Concerns This Week</h2>
                        </div>

                        <div className="concerns-list">
                            {topConcerns.map((concern, index) => (
                                <div key={index} className="concern-item">
                                    <div className="concern-info">
                                        <span className="concern-rank">#{index + 1}</span>
                                        <span className="concern-topic">{concern.topic}</span>
                                    </div>
                                    <div className="concern-bar-container">
                                        <div
                                            className="concern-bar"
                                            style={{ width: `${concern.percentage}%` }}
                                        ></div>
                                    </div>
                                    <span className="concern-percentage">{concern.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Common Themes */}
                    <div className="insights-section glass-card-static">
                        <div className="section-header">
                            <Brain size={24} className="section-icon" />
                            <h2 className="section-title">Common Themes</h2>
                        </div>

                        <div className="themes-list">
                            {commonThemes.map((theme, index) => (
                                <div key={index} className={`theme-card theme-${theme.color}`}>
                                    <div className="theme-icon">{theme.icon}</div>
                                    <div className="theme-content">
                                        <h4 className="theme-title">{theme.title}</h4>
                                        <p className="theme-description">{theme.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Frequently Misunderstood */}
                    <div className="insights-section glass-card-static full-width">
                        <div className="section-header">
                            <AlertCircle size={24} className="section-icon warning" />
                            <h2 className="section-title">Frequently Misunderstood Topics</h2>
                        </div>

                        <div className="misunderstood-grid">
                            {misunderstoodTopics.map((topic, index) => (
                                <div key={index} className="misunderstood-item">
                                    <span className="misunderstood-icon">💡</span>
                                    <span className="misunderstood-text">{topic}</span>
                                </div>
                            ))}
                        </div>

                        <Link to="/myths" className="btn btn-outline view-myths-btn">
                            Explore Myth vs Fact
                        </Link>
                    </div>
                </div>

                {/* Bottom Note */}
                <div className="insights-note">
                    <Shield size={18} />
                    <p>
                        All data is aggregated and anonymized. Individual user data is never analyzed or stored.
                        These insights are generated to help improve health awareness education.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AIInsights
