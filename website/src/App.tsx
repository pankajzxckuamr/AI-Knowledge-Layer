import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { DocumentUploader } from './components/DocumentUploader';
import { ChatInterface } from './components/ChatInterface';
import { DocumentList } from './components/DocumentList';

interface Document {
    id: string;
    title: string;
    type: 'webpage' | 'youtube' | 'pdf';
    url: string;
    content: string;
    addedAt: string;
}

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

function App() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [activeDocId, setActiveDocId] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [loading, setLoading] = useState(false);

    // Add document
    const handleAddDocument = async (doc: Omit<Document, 'id' | 'addedAt'>) => {
        const newDoc: Document = {
            ...doc,
            id: `doc_${Date.now()}`,
            addedAt: new Date().toISOString(),
        };
        setDocuments([...documents, newDoc]);
        setActiveDocId(newDoc.id);
        setMessages([]);
    };

    // Remove document
    const handleRemoveDocument = (id: string) => {
        setDocuments(documents.filter(doc => doc.id !== id));
        if (activeDocId === id) {
            setActiveDocId(documents[0]?.id || null);
            setMessages([]);
        }
    };

    // Send message
    const handleSendMessage = async (message: string) => {
        if (!message.trim() || documents.length === 0) return;

        // Add user message
        const userMsg: ChatMessage = { role: 'user', content: message };
        setMessages(prev => [...prev, userMsg]);
        setLoading(true);

        try {
            // Call backend API with all documents
            const response = await fetch('/api/batch-ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    questions: [message],
                    contentItems: documents.map(doc => ({
                        title: doc.title,
                        text: doc.content,
                        url: doc.url,
                    })),
                }),
            });

            const data = await response.json();
            const answer = data.results[0]?.answer || 'No response';

            // Add assistant response
            const assistantMsg: ChatMessage = { role: 'assistant', content: answer };
            setMessages(prev => [...prev, assistantMsg]);
        } catch (error) {
            console.error('Error:', error);
            const errorMsg: ChatMessage = {
                role: 'assistant',
                content: '⚠️ Error getting response. Please try again.',
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setLoading(false);
        }
    };

    const activeDocument = documents.find(doc => doc.id === activeDocId);

    return (
        <div className="app">
            <header className="app-header">
                <h1>🧠 AI Knowledge Layer</h1>
                <p>Learn and explore multiple documents with AI</p>
            </header>

            <div className="app-layout">
                {/* Left Sidebar */}
                <aside className="sidebar">
                    <DocumentUploader onAddDocument={handleAddDocument} />
                    <DocumentList
                        documents={documents}
                        activeId={activeDocId}
                        onSelect={setActiveDocId}
                        onRemove={handleRemoveDocument}
                    />
                </aside>

                {/* Main Content */}
                <main className="main-content">
                    {documents.length === 0 ? (
                        <div className="empty-state">
                            <h2>📚 No documents added</h2>
                            <p>Add webpages, YouTube links, or PDFs to get started!</p>
                            <p className="hint">Use the uploader on the left &rarr;</p>
                        </div>
                    ) : (
                        <>
                            {activeDocument && (
                                <div className="document-header">
                                    <h2>{activeDocument.title}</h2>
                                    <span className="doc-type">{activeDocument.type}</span>
                                </div>
                            )}
                            <ChatInterface
                                documents={documents}
                                messages={messages}
                                loading={loading}
                                onSendMessage={handleSendMessage}
                            />
                        </>
                    )}
                </main>
            </div>

            {/* Extension CTA */}
            <div className="extension-cta">
                <p>💡 Want quick analysis on any webpage?</p>
                <a href="#" className="btn-extension">Install Chrome Extension</a>
            </div>
        </div>
    );
}

export default App;
