import { Link } from 'react-router-dom'
import { ArrowLeft, Shield, Lock, Eye, Database, Brain, CheckCircle } from 'lucide-react'
import './Privacy.css'

const Privacy = () => {
    const commitments = [
        {
            icon: <Lock size={24} />,
            title: 'No Personal Data Collection',
            description: 'We do not collect names, email addresses, phone numbers, or any personally identifiable information. You remain completely anonymous.',
        },
        {
            icon: <Eye size={24} />,
            title: 'Anonymous Authentication',
            description: 'Our login system uses Firebase Anonymous Authentication. No account creation required, no passwords stored, no identity linked.',
        },
        {
            icon: <Database size={24} />,
            title: 'No Data Selling',
            description: 'We never sell, share, or monetize any user data. Your usage patterns are not tracked for advertising purposes.',
        },
        {
            icon: <Brain size={24} />,
            title: 'Responsible AI Usage',
            description: 'AI is used only for content summarization and moderation. It never provides medical diagnoses or stores individual interactions.',
        },
        {
            icon: <Shield size={24} />,
            title: 'Secure Infrastructure',
            description: 'All data is encrypted in transit and at rest. We use Firebase\'s secure infrastructure with industry-standard protection.',
        },
    ]

    const dataWeCollect = [
        { collected: true, item: 'Anonymous session identifiers (temporary)' },
        { collected: true, item: 'Age group selection (local storage only)' },
        { collected: true, item: 'Aggregate usage statistics (anonymized)' },
        { collected: false, item: 'Names or email addresses' },
        { collected: false, item: 'Phone numbers' },
        { collected: false, item: 'Location data' },
        { collected: false, item: 'Device identifiers' },
        { collected: false, item: 'Browsing history' },
        { collected: false, item: 'Personal health information' },
    ]

    return (
        <div className="privacy-page">
            <div className="privacy-container container">
                {/* Header */}
                <div className="privacy-header">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Home</span>
                    </Link>

                    <div className="header-content">
                        <div className="header-icon">
                            <Shield size={40} />
                        </div>
                        <h1 className="page-title">Privacy Policy</h1>
                        <p className="page-subtitle">
                            Your privacy is not just a feature — it's our foundation
                        </p>
                        <p className="last-updated">Last updated: December 2024</p>
                    </div>
                </div>

                {/* Summary Box */}
                <div className="summary-box glass-card-static">
                    <h2>TL;DR — The Short Version</h2>
                    <ul>
                        <li>✅ We don't collect personal information</li>
                        <li>✅ We don't track you</li>
                        <li>✅ We don't sell data</li>
                        <li>✅ We don't diagnose medical conditions</li>
                        <li>✅ Everything is anonymous</li>
                    </ul>
                </div>

                {/* Commitments */}
                <section className="section">
                    <h2 className="section-title">Our Privacy Commitments</h2>
                    <div className="commitments-list">
                        {commitments.map((commitment, index) => (
                            <div key={index} className="commitment-card glass-card">
                                <div className="commitment-icon">{commitment.icon}</div>
                                <div className="commitment-content">
                                    <h3>{commitment.title}</h3>
                                    <p>{commitment.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Data Collection */}
                <section className="section">
                    <h2 className="section-title">What We Do & Don't Collect</h2>
                    <div className="data-table glass-card-static">
                        <div className="data-list">
                            {dataWeCollect.map((item, index) => (
                                <div key={index} className={`data-item ${item.collected ? 'collected' : 'not-collected'}`}>
                                    <span className="data-icon">
                                        {item.collected ? '✓' : '✗'}
                                    </span>
                                    <span className="data-text">{item.item}</span>
                                    <span className="data-label">
                                        {item.collected ? 'Collected' : 'NOT Collected'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Additional Sections */}
                <section className="section">
                    <div className="policy-sections">
                        <div className="policy-section glass-card-static">
                            <h3>Third-Party Services</h3>
                            <p>
                                We use Firebase for anonymous authentication and hosting. Firebase's privacy
                                policy applies to their services. We have configured Firebase to minimize
                                data collection.
                            </p>
                        </div>

                        <div className="policy-section glass-card-static">
                            <h3>Cookies & Local Storage</h3>
                            <p>
                                We use local storage only to remember your age group selection for content
                                filtering. This data never leaves your device and can be cleared at any time
                                through your browser settings.
                            </p>
                        </div>

                        <div className="policy-section glass-card-static">
                            <h3>Children's Privacy</h3>
                            <p>
                                This platform is designed for teens with parental awareness. We do not knowingly
                                collect personal information from anyone. Age selection is used only for content
                                appropriateness, not identification.
                            </p>
                        </div>

                        <div className="policy-section glass-card-static">
                            <h3>Changes to This Policy</h3>
                            <p>
                                We may update this policy occasionally. Any changes will be reflected on this
                                page with an updated date. Continued use of the platform implies acceptance
                                of any changes.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <div className="privacy-contact glass-card-static">
                    <h3>Questions About Privacy?</h3>
                    <p>
                        If you have any questions or concerns about our privacy practices, please don't
                        hesitate to reach out.
                    </p>
                    <Link to="/contact" className="btn btn-outline">
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Privacy
