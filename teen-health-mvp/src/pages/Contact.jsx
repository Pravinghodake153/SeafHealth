import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Mail, ArrowLeft, Send, MessageCircle,
    Lightbulb, AlertCircle, CheckCircle
} from 'lucide-react'
import './Contact.css'

const Contact = () => {
    const [formData, setFormData] = useState({
        type: 'feedback',
        message: '',
        email: '',
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

    const contactTypes = [
        { id: 'feedback', label: 'General Feedback', icon: <MessageCircle size={20} /> },
        { id: 'suggestion', label: 'Feature Suggestion', icon: <Lightbulb size={20} /> },
        { id: 'issue', label: 'Report an Issue', icon: <AlertCircle size={20} /> },
    ]

    const handleSubmit = (e) => {
        e.preventDefault()
        // Simulate form submission
        setIsSubmitted(true)
        setTimeout(() => {
            setFormData({ type: 'feedback', message: '', email: '' })
            setIsSubmitted(false)
        }, 3000)
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    return (
        <div className="contact-page">
            <div className="contact-container container">
                {/* Header */}
                <div className="contact-header">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Home</span>
                    </Link>

                    <div className="header-content">
                        <div className="header-icon">
                            <Mail size={40} />
                        </div>
                        <h1 className="page-title">Contact Us</h1>
                        <p className="page-subtitle">
                            We'd love to hear from you. Share your feedback, suggestions, or report issues.
                        </p>
                    </div>
                </div>

                <div className="contact-grid">
                    {/* Form */}
                    <div className="contact-form-section glass-card-static">
                        {isSubmitted ? (
                            <div className="success-message">
                                <CheckCircle size={48} />
                                <h3>Thank You!</h3>
                                <p>Your message has been received. We appreciate your feedback!</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="label">What type of message is this?</label>
                                    <div className="type-buttons">
                                        {contactTypes.map((type) => (
                                            <button
                                                key={type.id}
                                                type="button"
                                                className={`type-btn ${formData.type === type.id ? 'active' : ''}`}
                                                onClick={() => setFormData({ ...formData, type: type.id })}
                                            >
                                                {type.icon}
                                                <span>{type.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="label" htmlFor="message">Your Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className="input textarea"
                                        placeholder="Tell us what's on your mind..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="label" htmlFor="email">Email (Optional)</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="input"
                                        placeholder="your@email.com (only if you want a response)"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                    <p className="form-hint">
                                        We respect your privacy. Email is only used to respond to your message.
                                    </p>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg submit-btn">
                                    <Send size={20} />
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Info */}
                    <div className="contact-info">
                        <div className="info-card glass-card-static">
                            <h3>Why Contact Us?</h3>
                            <ul>
                                <li>Share ideas for new features</li>
                                <li>Report bugs or issues</li>
                                <li>Partnership inquiries</li>
                                <li>Media or press requests</li>
                                <li>General questions</li>
                            </ul>
                        </div>

                        <div className="info-card glass-card-static">
                            <h3>Response Time</h3>
                            <p>
                                We aim to respond to all messages within 48 hours.
                                For urgent matters, please use our emergency resources.
                            </p>
                            <Link to="/emergency" className="btn btn-outline btn-sm">
                                Emergency Resources
                            </Link>
                        </div>

                        <div className="info-card glass-card-static privacy-note">
                            <h3>Privacy Note</h3>
                            <p>
                                Your message is handled confidentially. We don't store
                                personal information unless you provide an email for response.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
