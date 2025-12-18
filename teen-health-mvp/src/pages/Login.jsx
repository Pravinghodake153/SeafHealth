import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
    Lock, Shield, UserX, Eye, EyeOff,
    CheckCircle, ArrowRight, Fingerprint
} from 'lucide-react'
import './Login.css'

const Login = () => {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)

    const handleAnonymousLogin = async () => {
        setIsLoading(true)
        // Simulate authentication delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setIsLoading(false)
        navigate('/age')
    }

    const handleGoogleLogin = async () => {
        setIsLoading(true)
        // Simulate authentication delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setIsLoading(false)
        navigate('/age')
    }

    const privacyFeatures = [
        { icon: <UserX size={20} />, text: 'No name required' },
        { icon: <Lock size={20} />, text: 'No phone number' },
        { icon: <Eye size={20} />, text: 'No tracking' },
        { icon: <Shield size={20} />, text: 'End-to-end privacy' },
    ]

    return (
        <div className="login-page bg-gradient-hero">
            <div className="login-container container">
                <div className="login-card glass-card-static animate-fadeInUp">
                    {/* Header */}
                    <div className="login-header">
                        <div className="login-icon">
                            <Fingerprint size={40} />
                        </div>
                        <h1 className="login-title">Access SafeHealth</h1>
                        <p className="login-subtitle">
                            Your privacy is our priority. Continue with complete anonymity.
                        </p>
                    </div>

                    {/* Privacy Promise */}
                    <div className="privacy-promise">
                        <div className="privacy-badge">
                            <Shield size={16} />
                            <span>Privacy Promise</span>
                        </div>
                        <p className="privacy-text">
                            "No name. No phone number. No tracking. Your identity stays yours."
                        </p>
                    </div>

                    {/* Login Options */}
                    <div className="login-options">
                        <button
                            className="btn btn-primary btn-lg login-btn"
                            onClick={handleAnonymousLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="btn-loading">Connecting...</span>
                            ) : (
                                <>
                                    <Lock size={20} />
                                    Continue Anonymously
                                </>
                            )}
                        </button>

                        <div className="login-divider">
                            <span>or</span>
                        </div>

                        <button
                            className="btn btn-outline btn-lg login-btn google-btn"
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Continue with Google (Optional)
                        </button>
                    </div>

                    {/* Privacy Features */}
                    <div className="privacy-features">
                        {privacyFeatures.map((feature, index) => (
                            <div key={index} className="privacy-feature">
                                <span className="feature-icon">{feature.icon}</span>
                                <span className="feature-text">{feature.text}</span>
                            </div>
                        ))}
                    </div>

                    {/* Footer Links */}
                    <div className="login-footer">
                        <p className="footer-text">
                            By continuing, you agree to our{' '}
                            <Link to="/terms">Terms</Link> and{' '}
                            <Link to="/privacy">Privacy Policy</Link>
                        </p>
                    </div>
                </div>

                {/* Side Info */}
                <div className="login-info animate-fadeInUp stagger-2">
                    <h2 className="info-title">Why Anonymous?</h2>
                    <p className="info-text">
                        We believe everyone deserves access to health information without fear of judgment or exposure.
                        Your questions and concerns are valid — and they're nobody else's business.
                    </p>

                    <div className="info-features">
                        <div className="info-feature">
                            <CheckCircle size={20} className="info-check" />
                            <span>Ask questions without fear</span>
                        </div>
                        <div className="info-feature">
                            <CheckCircle size={20} className="info-check" />
                            <span>Learn at your own pace</span>
                        </div>
                        <div className="info-feature">
                            <CheckCircle size={20} className="info-check" />
                            <span>Zero personal data stored</span>
                        </div>
                    </div>

                    <Link to="/about" className="info-link">
                        Learn more about our mission
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Login
