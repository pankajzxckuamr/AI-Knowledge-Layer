/**
 * Content processing utilities
 * Chunk, filter, and process page content
 */

export interface ContentChunk {
    text: string;
    index: number;
}

/**
 * Split text into chunks
 */
export function chunkText(text: string, chunkSize: number = 500, overlap: number = 50): ContentChunk[] {
    const chunks: ContentChunk[] = [];
    const step = chunkSize - overlap;

    for (let i = 0; i < text.length; i += step) {
        const chunk = text.slice(i, i + chunkSize);
        chunks.push({
            text: chunk,
            index: chunks.length,
        });
    }

    return chunks;
}

/**
 * Calculate relevance score between text and query
 */
export function getRelevanceScore(text: string, query: string): number {
    const queryTerms = query.toLowerCase().split(/\s+/);
    const lowerText = text.toLowerCase();

    let score = 0;

    for (const term of queryTerms) {
        const regex = new RegExp(`\\b${term}\\b`, 'gi');
        const matches = lowerText.match(regex) || [];
        score += matches.length;
    }

    return score;
}

/**
 * Filter relevant chunks based on query
 */
export function getRelevantChunks(
    chunks: ContentChunk[],
    query: string,
    maxChunks: number = 5
): ContentChunk[] {
    const scored = chunks.map(chunk => ({
        ...chunk,
        score: getRelevanceScore(chunk.text, query),
    }));

    return scored
        .filter(chunk => chunk.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, maxChunks)
        .map(({ score, ...chunk }) => chunk);
}

/**
 * Clean and normalize text
 */
export function cleanText(text: string): string {
    return text
        .replace(/\s+/g, ' ')
        .replace(/[\n\r]+/g, ' ')
        .trim();
}

/**
 * Extract key sentences from text
 */
export function extractSentences(text: string, count: number = 3): string[] {
    const sentences = text
        .split(/[.!?]+/)
        .map(s => s.trim())
        .filter(s => s.length > 10)
        .slice(0, count);

    return sentences;
}
