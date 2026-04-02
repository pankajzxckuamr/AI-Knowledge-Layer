import React, { useState, useRef, useEffect } from 'react';

interface Document {
    id: string;
    title: string;
    type: string;
    content: string;
}

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

interface ChatInterfaceProps {
    documents: Document[];
    messages: ChatMessage[];
    loading: boolean;
    onSendMessage: (message: string) => void;
}

export function ChatInterface({
    documents,
    messages,
    loading,
    onSendMessage,
}: ChatInterfaceProps) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        onSendMessage(input);
        setInput('');
    };

    return (
        <div className="chat-interface">
            <div className="messages">
                {messages.length === 0 && (
                    <div className="chat-welcome">
                        <h3>Ask me anything about {documents.length} document(s)</h3>
                        <div className="suggestions">
                            <button
                                onClick={() => onSendMessage('Summarize the main points')}
                            >
                                📝 Summarize
                            </button>
                            <button
                                onClick={() => onSendMessage('What are the key concepts?')}
                            >
                                💡 Key Concepts
                            </button>
                            <button
                                onClick={() => onSendMessage('Compare the documents')}
                            >
                                🔀 Compare
                            </button>
                        </div>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.role}`}>
                        <div className="message-icon">
                            {msg.role === 'user' ? '👤' : '🤖'}
                        </div>
                        <div className="message-content">{msg.content}</div>
                    </div>
                ))}

                {loading && (
                    <div className="message assistant loading">
                        <div className="message-icon">🤖</div>
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <form className="input-area" onSubmit={handleSend}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about the content..."
                    disabled={loading || documents.length === 0}
                />
                <button type="submit" disabled={loading || !input.trim()}>
                    {loading ? '⏳' : '→'}
                </button>
            </form>
        </div>
    );
}
