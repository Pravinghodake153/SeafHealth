import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowLeft, X, Check, RefreshCw,
    ChevronLeft, ChevronRight, Share2,
    Lightbulb, BookOpen
} from 'lucide-react'
import './MythFact.css'

const MythFact = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false)
    const [activeCategory, setActiveCategory] = useState('all')

    const categories = [
        { id: 'all', label: 'All' },
        { id: 'body', label: 'Body' },
        { id: 'hygiene', label: 'Hygiene' },
        { id: 'nutrition', label: 'Nutrition' },
        { id: 'mental', label: 'Mental Health' },
    ]

    const mythFacts = [
        {
            id: 1,
            category: 'body',
            myth: "Periods are dirty and unclean",
            fact: "Periods are a completely natural biological process. Menstrual blood is not dirty — it's a mixture of blood and tissue that the body no longer needs.",
            explanation: "This myth has been perpetuated by cultural taboos, but medically, menstruation is a healthy sign that the reproductive system is functioning normally.",
        },
        {
            id: 2,
            category: 'hygiene',
            myth: "Acne is caused by eating oily foods",
            fact: "Acne is primarily caused by hormonal changes, genetics, and bacteria — not by eating oily or greasy foods.",
            explanation: "While a healthy diet is important for overall skin health, there's no direct link between eating pizza or french fries and getting pimples.",
        },
        {
            id: 3,
            category: 'body',
            myth: "Everyone goes through puberty at the same age",
            fact: "Puberty can start anywhere between ages 8-14 for girls and 9-15 for boys. Everyone's timeline is unique.",
            explanation: "Genetics, nutrition, and overall health all play a role in when puberty begins. Early or late puberty is usually normal.",
        },
        {
            id: 4,
            category: 'nutrition',
            myth: "Skipping meals helps you lose weight",
            fact: "Skipping meals can actually slow your metabolism and lead to overeating later. Regular, balanced meals are healthier.",
            explanation: "Your body needs consistent fuel throughout the day. Skipping meals can cause blood sugar crashes, fatigue, and poor concentration.",
        },
        {
            id: 5,
            category: 'mental',
            myth: "Feeling sad or anxious means something is wrong with you",
            fact: "Experiencing a range of emotions, including sadness and anxiety, is completely normal — especially during teen years.",
            explanation: "Hormonal changes and life transitions make emotions more intense. It only becomes a concern if feelings persist and affect daily life significantly.",
        },
        {
            id: 6,
            category: 'body',
            myth: "Cracking your knuckles causes arthritis",
            fact: "Studies have shown no connection between cracking knuckles and developing arthritis.",
            explanation: "The popping sound comes from gas bubbles bursting in the fluid between joints. While it might annoy others, it won't harm your joints.",
        },
        {
            id: 7,
            category: 'hygiene',
            myth: "Sweating means you're unfit or unhealthy",
            fact: "Sweating is your body's natural cooling mechanism. People who are fit often sweat more because their bodies are efficient at temperature regulation.",
            explanation: "Sweating during exercise or in warm weather is completely normal and healthy. It helps maintain your body temperature.",
        },
        {
            id: 8,
            category: 'mental',
            myth: "Asking for help is a sign of weakness",
            fact: "Seeking help when you need it is actually a sign of strength and self-awareness.",
            explanation: "Everyone needs support sometimes. Whether it's talking to a friend, family member, or counselor, reaching out takes courage.",
        },
    ]

    const filteredMyths = activeCategory === 'all'
        ? mythFacts
        : mythFacts.filter(m => m.category === activeCategory)

    const currentMyth = filteredMyths[currentIndex]

    const handleNext = () => {
        setIsFlipped(false)
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % filteredMyths.length)
        }, 200)
    }

    const handlePrev = () => {
        setIsFlipped(false)
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + filteredMyths.length) % filteredMyths.length)
        }, 200)
    }

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId)
        setCurrentIndex(0)
        setIsFlipped(false)
    }

    return (
        <div className="myths-page">
            <div className="myths-container container">
                {/* Header */}
                <div className="myths-header">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-content">
                        <h1 className="page-title">Myth vs Fact</h1>
                        <p className="page-subtitle">
                            Separate truth from fiction with evidence-based facts
                        </p>
                    </div>
                </div>

                {/* Categories */}
                <div className="myths-categories">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => handleCategoryChange(category.id)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Card Section */}
                <div className="card-section">
                    <div className="card-navigation">
                        <button
                            className="nav-btn btn-icon btn-ghost"
                            onClick={handlePrev}
                            disabled={filteredMyths.length <= 1}
                        >
                            <ChevronLeft size={24} />
                        </button>

                        {/* Flip Card */}
                        <div
                            className={`flip-card ${isFlipped ? 'flipped' : ''}`}
                            onClick={() => setIsFlipped(!isFlipped)}
                        >
                            <div className="flip-card-inner">
                                {/* Front - Myth */}
                                <div className="flip-card-front">
                                    <div className="card-header myth-header">
                                        <X size={28} className="myth-icon" />
                                        <span className="card-label">MYTH</span>
                                    </div>
                                    <div className="card-content">
                                        <p className="card-text">{currentMyth?.myth}</p>
                                    </div>
                                    <div className="card-footer">
                                        <span className="tap-hint">Tap to reveal the truth</span>
                                    </div>
                                </div>

                                {/* Back - Fact */}
                                <div className="flip-card-back">
                                    <div className="card-header fact-header">
                                        <Check size={28} className="fact-icon" />
                                        <span className="card-label">FACT</span>
                                    </div>
                                    <div className="card-content">
                                        <p className="card-text">{currentMyth?.fact}</p>
                                        <div className="explanation">
                                            <Lightbulb size={16} />
                                            <p>{currentMyth?.explanation}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            className="nav-btn btn-icon btn-ghost"
                            onClick={handleNext}
                            disabled={filteredMyths.length <= 1}
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Progress */}
                    <div className="card-progress">
                        <span>{currentIndex + 1} of {filteredMyths.length}</span>
                        <div className="progress-dots">
                            {filteredMyths.map((_, index) => (
                                <button
                                    key={index}
                                    className={`progress-dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => {
                                        setIsFlipped(false)
                                        setCurrentIndex(index)
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick List */}
                <div className="myths-list glass-card-static">
                    <div className="list-header">
                        <BookOpen size={24} />
                        <h2>All Myths & Facts</h2>
                    </div>

                    <div className="list-grid">
                        {filteredMyths.map((item, index) => (
                            <div
                                key={item.id}
                                className={`list-item ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => {
                                    setCurrentIndex(index)
                                    setIsFlipped(false)
                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                }}
                            >
                                <div className="item-myth">
                                    <X size={16} className="myth-icon" />
                                    <span>{item.myth}</span>
                                </div>
                                <div className="item-fact">
                                    <Check size={16} className="fact-icon" />
                                    <span>{item.fact}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MythFact
