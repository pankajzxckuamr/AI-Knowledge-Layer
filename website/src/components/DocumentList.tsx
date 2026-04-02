import React from 'react';

interface Document {
    id: string;
    title: string;
    type: 'webpage' | 'youtube' | 'pdf';
    url: string;
    content: string;
    addedAt: string;
}

interface DocumentListProps {
    documents: Document[];
    activeId: string | null;
    onSelect: (id: string) => void;
    onRemove: (id: string) => void;
}

export function DocumentList({
    documents,
    activeId,
    onSelect,
    onRemove,
}: DocumentListProps) {
    if (documents.length === 0) return null;

    const getIcon = (type: string) => {
        switch (type) {
            case 'webpage':
                return '🌐';
            case 'youtube':
                return '▶️';
            case 'pdf':
                return '📑';
            default:
                return '📄';
        }
    };

    return (
        <div className="document-list">
            <h4>Documents ({documents.length})</h4>
            <div className="doc-items">
                {documents.map(doc => (
                    <div
                        key={doc.id}
                        className={`doc-item ${activeId === doc.id ? 'active' : ''}`}
                    >
                        <button
                            className="doc-title"
                            onClick={() => onSelect(doc.id)}
                            title={doc.title}
                        >
                            <span className="doc-icon">{getIcon(doc.type)}</span>
                            <span className="doc-name">{doc.title}</span>
                        </button>
                        <button
                            className="doc-remove"
                            onClick={() => onRemove(doc.id)}
                            title="Remove"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
