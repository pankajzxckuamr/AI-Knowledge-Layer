/**
 * Background Service Worker
 * Handles messaging between content script and side panel
 */

interface Message {
    action: string;
    payload?: any;
}

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

interface TabContext {
    url: string;
    pageContent: any;
    chatHistory: ChatMessage[];
}

// Store context per tab
const tabContexts = new Map<number, TabContext>();

/**
 * Handle messages from content script and side panel
 */
chrome.runtime.onMessage.addListener((message: Message, sender: any, sendResponse: any) => {
    const tabId = sender.tab?.id;

    if (!tabId) {
        sendResponse({ error: 'No tab ID' });
        return;
    }

    switch (message.action) {
        case 'getPageContent':
            handleGetPageContent(tabId, sendResponse);
            break;

        case 'sendQuestion':
            handleQuestion(message.payload, tabId, sendResponse);
            break;

        case 'getChatHistory':
            handleGetChatHistory(tabId, sendResponse);
            break;

        case 'clearChat':
            handleClearChat(tabId, sendResponse);
            break;

        default:
            sendResponse({ error: 'Unknown action' });
    }

    return true; // Keep channel open for async response
});

/**
 * Get page content from content script
 */
async function handleGetPageContent(tabId: number, sendResponse: (response: any) => void) {
    try {
        const response = await chrome.tabs.sendMessage(tabId, { action: 'getPageContent' });

        // Store in tab context
        if (!tabContexts.has(tabId)) {
            tabContexts.set(tabId, {
                url: response.content.url,
                pageContent: response.content,
                chatHistory: [],
            });
        } else {
            const context = tabContexts.get(tabId)!;
            context.pageContent = response.content;
        }

        sendResponse({ success: true, content: response.content });
    } catch (error) {
        sendResponse({ error: String(error) });
    }
}

/**
 * Handle user question - send to backend API
 */
async function handleQuestion(
    payload: { question: string; pageContent: any },
    tabId: number,
    sendResponse: (response: any) => void
) {
    try {
        const context = tabContexts.get(tabId);

        // Add user message to history
        const userMessage = { role: 'user' as const, content: payload.question };
        if (context) {
            context.chatHistory.push(userMessage);
        }

        // Send to backend
        const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
        const response = await fetch(`${backendUrl}/api/ask`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                question: payload.question,
                pageContent: payload.pageContent,
                chatHistory: context?.chatHistory || [],
            }),
        });

        const data = await response.json();

        // Add assistant response to history
        const assistantMessage = {
            role: 'assistant' as const,
            content: data.answer,
            sources: data.sources,
        };
        if (context) {
            context.chatHistory.push(assistantMessage);
        }

        sendResponse({
            success: true,
            answer: data.answer,
            sources: data.sources,
        });
    } catch (error) {
        sendResponse({ error: String(error) });
    }
}

/**
 * Get chat history for current tab
 */
function handleGetChatHistory(tabId: number, sendResponse: (response: any) => void) {
    const context = tabContexts.get(tabId);
    sendResponse({
        success: true,
        history: context?.chatHistory || [],
    });
}

/**
 * Clear chat for current tab
 */
function handleClearChat(tabId: number, sendResponse: (response: any) => void) {
    const context = tabContexts.get(tabId);
    if (context) {
        context.chatHistory = [];
    }
    sendResponse({ success: true });
}

/**
 * Clean up when tab is closed
 */
chrome.tabs.onRemoved.addListener((tabId: number) => {
    tabContexts.delete(tabId);
});

console.log('AI Knowledge Layer: Background service worker loaded');
