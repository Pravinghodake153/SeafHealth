import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    Bot, Send, AlertTriangle,
    ArrowLeft, RefreshCw, Shield, Loader
} from 'lucide-react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import './Chatbot.css'

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI('AIzaSyAxC4yUrOpnaW230_t6rAVjsfMuSJTRl9I')

const SYSTEM_PROMPT = `You are a friendly, empathetic health awareness assistant for teenagers called "SafeHealth Bot". 

IMPORTANT RULES:
1. You provide EDUCATIONAL AWARENESS only, NOT medical diagnosis or treatment advice
2. Always be age-appropriate, supportive, and non-judgmental
3. For any serious health concerns, always recommend consulting a doctor or trusted adult
4. Never provide specific medication advice
5. If someone mentions self-harm, suicide, or abuse, immediately provide crisis resources and encourage them to seek help
6. Keep responses concise (2-3 paragraphs max) and easy to understand
7. Use a warm, reassuring tone
8. Focus on normalizing common teen health experiences when appropriate

Topics you can help with:
- Puberty and body changes
- Emotional well-being and mental health awareness
- Personal hygiene
- Nutrition basics
- Sleep and energy
- Common health myths
- When to see a doctor

Always end responses by asking if they have more questions or need clarification.

Remember: You are NOT a doctor. Always include appropriate disclaimers when discussing health topics.`

const Chatbot = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            content: "Hi there! 👋 I'm your SafeHealth assistant, here to help you learn about health topics in a safe, judgment-free space.\n\n**Important:** I provide educational information only, not medical advice. For health concerns, always talk to a doctor or trusted adult.\n\nWhat would you like to learn about today? You can ask about:\n• Body changes & puberty\n• Emotions & mental health\n• Hygiene tips\n• Nutrition basics\n• Or any other health topic!",
        },
    ])
    const [inputValue, setInputValue] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef(null)
    const chatSessionRef = useRef(null)

    // Initialize chat session
    useEffect(() => {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
        chatSessionRef.current = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: SYSTEM_PROMPT }],
                },
                {
                    role: 'model',
                    parts: [{ text: "I understand. I'm SafeHealth Bot, a friendly health awareness assistant for teenagers. I'll provide educational information in a supportive, age-appropriate way while always recommending professional help for serious concerns. I'm ready to help!" }],
                },
            ],
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
            },
        })
    }, [])

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = async () => {
        if (!inputValue.trim() || isLoading) return

        const userMessage = {
            id: messages.length + 1,
            type: 'user',
            content: inputValue.trim(),
        }

        setMessages(prev => [...prev, userMessage])
        setInputValue('')
        setIsLoading(true)

        try {
            const result = await chatSessionRef.current.sendMessage(inputValue.trim())
            const response = await result.response
            const text = response.text()

            const botMessage = {
                id: messages.length + 2,
                type: 'bot',
                content: text,
            }

            setMessages(prev => [...prev, botMessage])
        } catch (error) {
            console.error('Error sending message:', error)
            const errorMessage = {
                id: messages.length + 2,
                type: 'bot',
                content: "I'm sorry, I encountered an issue processing your question. Please try again, or if you have an urgent health concern, please talk to a trusted adult or healthcare provider.",
                isError: true,
            }
            setMessages(prev => [...prev, errorMessage])
        } finally {
            setIsLoading(false)
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    const handleReset = () => {
        // Reinitialize chat session
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
        chatSessionRef.current = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: SYSTEM_PROMPT }],
                },
                {
                    role: 'model',
                    parts: [{ text: "I understand. I'm SafeHealth Bot, a friendly health awareness assistant for teenagers. I'll provide educational information in a supportive, age-appropriate way while always recommending professional help for serious concerns. I'm ready to help!" }],
                },
            ],
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
            },
        })

        setMessages([
            {
                id: 1,
                type: 'bot',
                content: "Hi there! 👋 I'm your SafeHealth assistant, here to help you learn about health topics in a safe, judgment-free space.\n\n**Important:** I provide educational information only, not medical advice. For health concerns, always talk to a doctor or trusted adult.\n\nWhat would you like to learn about today?",
            },
        ])
    }

    const quickQuestions = [
        "Is it normal to feel tired during puberty?",
        "How can I deal with mood swings?",
        "What causes acne?",
        "How much sleep do teens need?",
    ]

    const handleQuickQuestion = (question) => {
        setInputValue(question)
    }

    return (
        <div className="chatbot-page">
            <div className="chatbot-container container">
                {/* Header */}
                <div className="chatbot-header glass-card-static">
                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>

                    <div className="header-center">
                        <div className="bot-avatar">
                            <Bot size={24} />
                        </div>
                        <div className="header-info">
                            <h1 className="header-title">Health Awareness Chatbot</h1>
                            <span className="header-status">
                                <span className="status-dot"></span>
                                Powered by AI
                            </span>
                        </div>
                    </div>

                    <button className="btn btn-ghost btn-icon" onClick={handleReset} title="Reset Chat">
                        <RefreshCw size={20} />
                    </button>
                </div>

                {/* Disclaimer */}
                <div className="chatbot-disclaimer">
                    <AlertTriangle size={16} />
                    <span>
                        <strong>Disclaimer:</strong> This chatbot provides educational awareness only, not medical diagnosis.
                        Always consult a healthcare professional for medical advice.
                    </span>
                </div>

                {/* Chat Area */}
                <div className="chat-area glass-card-static">
                    <div className="messages-container">
                        {messages.map((message) => (
                            <div key={message.id} className={`message message-${message.type} ${message.isError ? 'message-error' : ''}`}>
                                {message.type === 'bot' && (
                                    <div className="message-avatar">
                                        <Bot size={18} />
                                    </div>
                                )}

                                <div className="message-content">
                                    <p className="message-text">{message.content}</p>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="message message-bot">
                                <div className="message-avatar">
                                    <Bot size={18} />
                                </div>
                                <div className="message-content">
                                    <div className="typing-indicator">
                                        <Loader size={16} className="spinner" />
                                        <span>Thinking...</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Quick Questions */}
                {messages.length === 1 && (
                    <div className="quick-questions">
                        <p className="quick-label">Try asking:</p>
                        <div className="quick-buttons">
                            {quickQuestions.map((question, index) => (
                                <button
                                    key={index}
                                    className="quick-btn"
                                    onClick={() => handleQuickQuestion(question)}
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="chat-input-area glass-card-static">
                    <input
                        type="text"
                        className="input chat-input"
                        placeholder="Ask a health question..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-primary btn-icon"
                        onClick={sendMessage}
                        disabled={isLoading || !inputValue.trim()}
                    >
                        <Send size={20} />
                    </button>
                </div>

                {/* Privacy Badge */}
                <div className="privacy-badge-container">
                    <div className="privacy-badge-small">
                        <Shield size={14} />
                        <span>Conversation not stored permanently</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Chatbot
