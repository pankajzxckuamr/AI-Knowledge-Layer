/**
 * Content Script - Extracts page content and sends to background script
 * Handles user interactions within the page
 */

interface PageContent {
    title: string;
    url: string;
    text: string;
    html: string;
}
interface Message {
    action: string;
    payload?: any;
}
/**
 * Extract visible text from the page
 */
function extractPageText(): string {
    // Remove script and style elements
    const scripts = document.querySelectorAll('script, style, noscript');
    scripts.forEach(script => script.remove());

    // Get visible text
    return document.body.innerText || '';
}

/**
 * Chunk text into smaller pieces for processing
 */
function chunkText(text: string, size: number = 500): string[] {
    const chunks: string[] = [];
    for (let i = 0; i < text.length; i += size) {
        chunks.push(text.slice(i, i + size));
    }
    return chunks;
}

/**
 * Extract full page content
 */
function getPageContent(): PageContent {
    const text = extractPageText();
    return {
        title: document.title,
        url: window.location.href,
        text: text,
        html: document.documentElement.outerHTML.substring(0, 50000), // Limit HTML size
    };
}

/**
 * Store page content in session storage for quick access
 */
function cachePageContent(content: PageContent) {
    const cache = {
        ...content,
        chunks: chunkText(content.text),
        timestamp: Date.now(),
    };
    sessionStorage.setItem('pageContent', JSON.stringify(cache));
}

/**
 * Listen for messages from background script
 */
chrome.runtime.onMessage.addListener((request: Message, sender: any, sendResponse: any) => {
    if (request.action === 'getPageContent') {
        const content = getPageContent();
        cachePageContent(content);
        sendResponse({ success: true, content });
    } else if (request.action === 'extractText') {
        const text = extractPageText();
        sendResponse({ success: true, text });
    }
});

console.log('AI Knowledge Layer: Content script loaded');
