import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    sources?: string[];
}

export function SidePanel() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [pageContent, setPageContent] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load page content and chat history on mount
    useEffect(() => {
        loadPageContent();
        loadChatHistory();
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    async function loadPageContent() {
        try {
            const response = await chrome.runtime.sendMessage({
                action: 'getPageContent',
            });
            if (response.success) {
                setPageContent(response.content);
            }
        } catch (error) {
            setError('Failed to load page content');
            console.error(error);
        }
    }

    async function loadChatHistory() {
        try {
            const response = await chrome.runtime.sendMessage({
                action: 'getChatHistory',
            });
            if (response.success) {
                setMessages(response.history);
            }
        } catch (error) {
            console.error('Failed to load chat history:', error);
        }
    }

    async function handleSendMessage(e: React.FormEvent) {
        e.preventDefault();
        if (!input.trim() || loading || !pageContent) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages((prev: Message[]) => [...prev, userMessage]);
        setInput('');
        setLoading(true);
        setError(null);

        try {
            const response = await chrome.runtime.sendMessage({
                action: 'sendQuestion',
                payload: {
                    question: input,
                    pageContent: pageContent,
                },
            });

            if (response.success) {
                const assistantMessage: Message = {
                    role: 'assistant',
                    content: response.answer,
                    sources: response.sources,
                };
                setMessages((prev: Message[]) => [...prev, assistantMessage]);
            } else {
                setError(response.error || 'Failed to get response');
            }
        } catch (error) {
            setError(String(error));
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    }

    async function handleClearChat() {
        try {
            await chrome.runtime.sendMessage({ action: 'clearChat' });
            setMessages([]);
        } catch (error) {
            console.error('Failed to clear chat:', error);
        }
    }

    return (
        <div className="sidepanel">
            <div className="sidepanel-header">
                <h1>🧠 AI Knowledge Layer</h1>
                <button
                    onClick={handleClearChat}
                    className="clear-btn"
                    title="Clear chat history"
                >
                    ✕
                </button>
            </div>

            <div className="messages-container">
                {messages.length === 0 && !pageContent && (
                    <div className="empty-state">
                        <p>📄 Loading page content...</p>
                    </div>
                )}

                {messages.length === 0 && pageContent && (
                    <div className="empty-state">
                        <p>👋 Ask me anything about this page!</p>
                        <small>Page: {pageContent.title}</small>
                    </div>
                )}

                {messages.map((msg: Message, idx: number) => (
                    <div key={idx} className={`message ${msg.role}`}>
                        <div className="message-content">
                            {msg.role === 'user' ? '👤' : '🤖'} {msg.content}
                        </div>
                        {msg.sources && msg.sources.length > 0 && (
                            <div className="message-sources">
                                <small>📌 From page: {msg.sources.join(', ')}</small>
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <div className="message assistant loading">
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        ⚠️ {error}
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="input-container">
                <form onSubmit={handleSendMessage} className="input-form">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        disabled={loading || !pageContent}
                        className="input-field"
                    />
                    <button
                        type="submit"
                        disabled={loading || !pageContent || !input.trim()}
                        className="send-btn"
                    >
                        {loading ? '...' : '→'}
                    </button>
                </form>
                <small className="hint">💡 Powered by AI</small>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<SidePanel />);
