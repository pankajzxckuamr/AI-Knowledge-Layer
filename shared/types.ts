/**
 * Shared types across extension, backend, and website
 */

export interface PageContent {
    title: string;
    url: string;
    text: string;
    chunks?: ContentChunk[];
}

export interface ContentChunk {
    text: string;
    index: number;
    score?: number;
}

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    sources?: string[];
}

export interface AskRequest {
    question: string;
    pageContent: PageContent;
    chatHistory?: ChatMessage[];
}

export interface AskResponse {
    answer: string;
    sources: string[];
    metadata: {
        pageTitle: string;
        timestamp: string;
        tokensUsed: number;
    };
}

export interface BatchAskRequest {
    questions: string[];
    contentItems: Array<{
        title: string;
        text: string;
        url: string;
    }>;
}

export interface BatchAskResponse {
    results: Array<{
        question: string;
        answer?: string;
        sources?: string[];
        error?: string;
        success: boolean;
    }>;
    timestamp: string;
}

export interface Document {
    id: string;
    title: string;
    type: 'webpage' | 'youtube' | 'pdf';
    url: string;
    content: string;
    addedAt: string;
}
