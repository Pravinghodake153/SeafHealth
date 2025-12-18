import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Lock, ChevronRight, CheckCircle, Info } from 'lucide-react'
import './AgeSelection.css'

const AgeSelection = () => {
    const navigate = useNavigate()
    const [selectedAge, setSelectedAge] = useState(null)

    const ageGroups = [
        {
            id: '10-13',
            label: '10-13',
            title: 'Pre-Teen',
            description: 'Basic health awareness and body changes',
            icon: '🌱',
            color: 'primary',
        },
        {
            id: '14-17',
            label: '14-17',
            title: 'Teen',
            description: 'Comprehensive health education',
            icon: '🌿',
            color: 'secondary',
        },
        {
            id: '18+',
            label: '18+',
            title: 'Young Adult',
            description: 'Full access to all resources',
            icon: '🌳',
            color: 'accent',
        },
    ]

    const handleContinue = () => {
        if (selectedAge) {
            // Store age selection in localStorage (no personal data)
            localStorage.setItem('ageGroup', selectedAge)
            navigate('/dashboard')
        }
    }

    return (
        <div className="age-page bg-gradient-hero">
            <div className="age-container container">
                <div className="age-content">
                    {/* Header */}
                    <div className="age-header animate-fadeInDown">
                        <div className="age-icon">
                            <Shield size={32} />
                        </div>
                        <h1 className="age-title">Select Your Age Group</h1>
                        <p className="age-subtitle">
                            Content is adjusted to ensure safety and appropriateness for your age.
                        </p>
                    </div>

                    {/* Age Cards */}
                    <div className="age-grid">
                        {ageGroups.map((group, index) => (
                            <button
                                key={group.id}
                                className={`age-card age-card-${group.color} ${selectedAge === group.id ? 'selected' : ''} animate-fadeInUp`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onClick={() => setSelectedAge(group.id)}
                            >
                                <div className="age-card-icon">{group.icon}</div>
                                <div className="age-card-content">
                                    <span className="age-card-label">{group.label}</span>
                                    <h3 className="age-card-title">{group.title}</h3>
                                    <p className="age-card-description">{group.description}</p>
                                </div>
                                <div className="age-card-check">
                                    {selectedAge === group.id && <CheckCircle size={24} />}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Privacy Note */}
                    <div className="age-privacy animate-fadeInUp stagger-3">
                        <Info size={18} />
                        <p>
                            <strong>Privacy Note:</strong> Your selection is stored locally on your device only.
                            No personal data is collected or transmitted.
                        </p>
                    </div>

                    {/* Continue Button */}
                    <div className="age-actions animate-fadeInUp stagger-4">
                        <button
                            className="btn btn-primary btn-lg"
                            onClick={handleContinue}
                            disabled={!selectedAge}
                        >
                            Continue to Dashboard
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AgeSelection
