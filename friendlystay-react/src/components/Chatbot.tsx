import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { API_BASE_URL as API } from '../config/api';

interface ChatMessage {
    text: string;
    isUser: boolean;
    quickActions?: string[];
}

interface HistoryEntry {
    role: 'user' | 'assistant';
    content: string;
}

const WELCOME_TEXT = "👋 Hello! Welcome to Friendlystay Homestay.\n\nI can help you with bookings, pricing, amenities, and more. What would you like to know?";
const QUICK_ACTIONS = ['Room Availability', 'Pricing', 'Locations', 'Amenities', 'Book Now', 'Contact Us'];

// Keeps the payload small; the backend also enforces its own cap
const MAX_HISTORY_SENT = 10;

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            text: WELCOME_TEXT,
            isUser: false,
            quickActions: QUICK_ACTIONS
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const buildHistory = (chatLog: ChatMessage[]): HistoryEntry[] =>
        chatLog
            .filter(m => m.text !== WELCOME_TEXT)
            .slice(-MAX_HISTORY_SENT)
            .map(m => ({ role: m.isUser ? ('user' as const) : ('assistant' as const), content: m.text }));

    const handleSend = async (text: string) => {
        const trimmed = text.trim();
        if (!trimmed || isTyping) return;

        const userMessage: ChatMessage = { text: trimmed, isUser: true };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        try {
            const params = new URLSearchParams();
            params.append('message', trimmed);
            const history = buildHistory([...messages, userMessage]);
            history.forEach((m, i) => {
                params.append(`history[${i}][role]`, m.role);
                params.append(`history[${i}][content]`, m.content);
            });
            const res = await fetch(`${API}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
                body: params
            });
            const data = await res.json();
            setMessages(prev => [...prev, {
                text: data.reply || "Sorry, I couldn't process that. Please WhatsApp us at +91 98409 20824.",
                isUser: false
            }]);
        } catch (err) {
            console.error('Chatbot request failed:', err);
            setMessages(prev => [...prev, {
                text: "I'm having connection trouble right now. 📞 Please reach us directly at +91 98409 20824 or via WhatsApp.",
                isUser: false
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            <button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open Chatbot"
            >
                <MessageSquare />
            </button>

            <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
                <div className="chatbot-header">
                    <div className="chatbot-header-info">
                        <div className="chatbot-avatar">🏠</div>
                        <div>
                            <h4>Friendlystay Bot</h4>
                            <p>Always online • AI powered</p>
                        </div>
                    </div>
                    <button className="chatbot-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                <div className="chatbot-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-message ${msg.isUser ? 'user' : 'bot'}`}>
                            <div className="chat-bubble" style={{ whiteSpace: 'pre-line' }}>
                                {msg.text}
                                {msg.quickActions && (
                                    <div className="chat-quick-actions">
                                        {msg.quickActions.map(action => (
                                            <button
                                                key={action}
                                                className="chat-quick-btn"
                                                onClick={() => handleSend(action)}
                                            >
                                                {action}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="chat-message bot">
                            <div className="chat-bubble">
                                <div className="typing-indicator">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chatbot-input">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                        disabled={isTyping}
                    />
                    <button onClick={() => handleSend(inputValue)} disabled={isTyping}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </>
    );
};

export default Chatbot;
