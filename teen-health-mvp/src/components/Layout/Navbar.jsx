import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Heart, Shield, Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import './Navbar.css'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()
    const { theme, toggleTheme } = useTheme()

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' },
    ]

    const isActive = (path) => location.pathname === path

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                <Link to="/" className="navbar-brand">
                    <div className="brand-icon">
                        <Heart size={24} />
                        <Shield size={16} className="shield-icon" />
                    </div>
                    <span className="brand-text">SafeHealth</span>
                </Link>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <div className="navbar-links">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className="navbar-actions">
                        {/* Theme Toggle */}
                        <button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            <div className="toggle-track">
                                <Sun size={14} className="toggle-icon sun" />
                                <Moon size={14} className="toggle-icon moon" />
                                <div className={`toggle-thumb ${theme === 'light' ? 'light' : ''}`} />
                            </div>
                        </button>

                        <Link to="/login" className="btn btn-outline btn-sm" onClick={() => setIsOpen(false)}>
                            Get Started
                        </Link>
                    </div>
                </div>

                <button
                    className="navbar-toggle btn-icon btn-ghost"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    )
}

export default Navbar
