import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    MessageCircle, Send, ThumbsUp, Flag,
    ArrowLeft, Search, Filter, Shield, Clock,
    Plus, ChevronDown
} from 'lucide-react'
import './QandA.css'

const QandA = () => {
    const [activeCategory, setActiveCategory] = useState('all')
    const [showAskModal, setShowAskModal] = useState(false)
    const [newQuestion, setNewQuestion] = useState('')

    const categories = [
        { id: 'all', label: 'All Questions' },
        { id: 'body', label: 'Body Changes' },
        { id: 'emotions', label: 'Emotions' },
        { id: 'hygiene', label: 'Hygiene' },
        { id: 'nutrition', label: 'Nutrition' },
    ]

    const questions = [
        {
            id: 1,
            question: "Is it normal to feel tired all the time during puberty?",
            answer: "Yes, feeling tired during puberty is very common! Your body is growing rapidly and going through many changes, which requires a lot of energy. Make sure you're getting 8-10 hours of sleep, eating nutritious food, and staying hydrated. If extreme fatigue persists, it's worth talking to a doctor.",
            category: 'body',
            upvotes: 42,
            timestamp: '2 hours ago',
            isAnswered: true,
        },
        {
            id: 2,
            question: "Why do I get mood swings so often?",
            answer: "Mood swings during your teen years are completely normal and are caused by hormonal changes. Your brain is also developing, which affects how you process emotions. Try to get enough sleep, exercise regularly, and talk to someone you trust when you're feeling overwhelmed.",
            category: 'emotions',
            upvotes: 38,
            timestamp: '4 hours ago',
            isAnswered: true,
        },
        {
            id: 3,
            question: "How often should I wash my face to prevent acne?",
            answer: "Washing your face twice a day (morning and night) with a gentle cleanser is recommended. Over-washing can actually irritate your skin and make acne worse. Always remove any makeup before bed, and try to avoid touching your face throughout the day.",
            category: 'hygiene',
            upvotes: 56,
            timestamp: '1 day ago',
            isAnswered: true,
        },
        {
            id: 4,
            question: "Is it okay to skip breakfast?",
            answer: "While it's not harmful to occasionally skip breakfast, eating a healthy breakfast helps fuel your body and brain for the day. Studies show that teens who eat breakfast perform better in school and have more energy. Try to include protein and whole grains in your morning meal.",
            category: 'nutrition',
            upvotes: 29,
            timestamp: '1 day ago',
            isAnswered: true,
        },
        {
            id: 5,
            question: "Why am I suddenly sweating more than before?",
            answer: "Increased sweating is a normal part of puberty! Your sweat glands become more active during this time. Using deodorant or antiperspirant daily, showering regularly, and wearing breathable fabrics can help manage it. This is completely normal and everyone goes through it.",
            category: 'body',
            upvotes: 45,
            timestamp: '2 days ago',
            isAnswered: true,
        },
    ]

    const filteredQuestions = activeCategory === 'all'
        ? questions
        : questions.filter(q => q.category === activeCategory)

    const handleAskQuestion = () => {
        if (newQuestion.trim()) {
            // In a real app, this would submit to a backend
            setShowAskModal(false)
            setNewQuestion('')
            alert('Your question has been submitted anonymously!')
        }
    }

    return (
        <div className="qa-page">
            <div className="qa-container container">
                {/* Header */}
                <div className="qa-header">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-content">
                        <h1 className="page-title">Anonymous Q&A</h1>
                        <p className="page-subtitle">
                            Ask questions anonymously and get answers from our moderated community
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => setShowAskModal(true)}
                    >
                        <Plus size={18} />
                        Ask a Question
                    </button>
                </div>

                {/* Privacy Notice */}
                <div className="privacy-notice">
                    <Shield size={18} />
                    <span>All questions are anonymous. No usernames or personal information is displayed.</span>
                </div>

                {/* Filters */}
                <div className="qa-filters glass-card-static">
                    <div className="filter-categories">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category.id)}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Questions List */}
                <div className="questions-list">
                    {filteredQuestions.map((item, index) => (
                        <div
                            key={item.id}
                            className="qa-card glass-card animate-fadeInUp"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="qa-main">
                                <div className="qa-question">
                                    <MessageCircle size={20} className="question-icon" />
                                    <h3 className="question-text">{item.question}</h3>
                                </div>

                                <div className="qa-answer">
                                    <p>{item.answer}</p>
                                </div>

                                <div className="qa-meta">
                                    <span className="qa-category">{item.category}</span>
                                    <span className="qa-time">
                                        <Clock size={14} />
                                        {item.timestamp}
                                    </span>
                                </div>
                            </div>

                            <div className="qa-actions">
                                <button className="action-btn upvote-btn">
                                    <ThumbsUp size={18} />
                                    <span>{item.upvotes}</span>
                                </button>
                                <button className="action-btn report-btn">
                                    <Flag size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Ask Question Modal */}
                {showAskModal && (
                    <div className="modal-overlay" onClick={() => setShowAskModal(false)}>
                        <div className="modal-content glass-card-static" onClick={e => e.stopPropagation()}>
                            <h2 className="modal-title">Ask a Question</h2>
                            <p className="modal-subtitle">
                                Your question will be posted anonymously. Please be respectful and follow community guidelines.
                            </p>

                            <textarea
                                className="input textarea"
                                placeholder="Type your question here..."
                                value={newQuestion}
                                onChange={(e) => setNewQuestion(e.target.value)}
                                rows={4}
                            />

                            <div className="modal-privacy">
                                <Shield size={16} />
                                <span>Your identity will never be revealed</span>
                            </div>

                            <div className="modal-actions">
                                <button
                                    className="btn btn-outline"
                                    onClick={() => setShowAskModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleAskQuestion}
                                    disabled={!newQuestion.trim()}
                                >
                                    <Send size={18} />
                                    Submit Question
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default QandA
