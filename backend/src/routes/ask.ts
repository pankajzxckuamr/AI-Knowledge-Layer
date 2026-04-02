/**
 * /ask endpoint - Main API for answering questions
 */

import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import {
    chunkText,
    getRelevantChunks,
    cleanText,
    extractSentences,
} from '../utils/contentProcessor';
import { callOpenAI, buildPrompt, ChatMessage } from '../services/llmService';

const router = Router();

interface AskRequest {
    question: string;
    pageContent: {
        title: string;
        url: string;
        text: string;
    };
    chatHistory?: ChatMessage[];
}

interface AskResponse {
    answer: string;
    sources: string[];
    metadata: {
        pageTitle: string;
        timestamp: string;
        tokensUsed: number;
    };
}

/**
 * POST /api/ask
 * Main endpoint for asking questions about page content
 */
router.post(
    '/ask',
    asyncHandler(async (req: Request, res: Response) => {
        const { question, pageContent, chatHistory = [] }: AskRequest = req.body;

        // Validation
        if (!question || !question.trim()) {
            return res.status(400).json({
                error: 'Question is required',
            });
        }

        if (!pageContent || !pageContent.text) {
            return res.status(400).json({
                error: 'Page content is required',
            });
        }

        // Step 1: Clean and chunk page content
        const cleanedText = cleanText(pageContent.text);
        const chunks = chunkText(cleanedText, 500, 50);

        // Step 2: Find relevant chunks
        const relevantChunks = getRelevantChunks(chunks, question, 5);
        const relevantTexts = relevantChunks.map(chunk => chunk.text);

        // Step 3: Extract key sentences from relevant chunks
        const keySentences = relevantTexts
            .flatMap(text => extractSentences(text, 2))
            .slice(0, 3);

        // Step 4: Build smart prompt
        const messages = buildPrompt(
            question,
            pageContent.text,
            keySentences,
            chatHistory
        );

        // Step 5: Call LLM
        const llmResponse = await callOpenAI({
            messages,
            temperature: 0.7,
            maxTokens: 1000,
        });

        // Step 6: Prepare response
        const response: AskResponse = {
            answer: llmResponse.answer,
            sources: keySentences,
            metadata: {
                pageTitle: pageContent.title,
                timestamp: new Date().toISOString(),
                tokensUsed: llmResponse.usage.totalTokens,
            },
        };

        res.json(response);
    })
);

/**
 * POST /api/batch-ask
 * Batch endpoint for multiple questions (website feature)
 */
router.post(
    '/batch-ask',
    asyncHandler(async (req: Request, res: Response) => {
        const { questions, contentItems } = req.body;

        if (!questions || !Array.isArray(questions)) {
            return res.status(400).json({
                error: 'Questions array is required',
            });
        }

        if (!contentItems || !Array.isArray(contentItems)) {
            return res.status(400).json({
                error: 'Content items array is required',
            });
        }

        const results = await Promise.all(
            questions.map(async (question: string) => {
                try {
                    const combinedText = contentItems
                        .map((item: any) => item.text)
                        .join('\n\n---\n\n');

                    const cleanedText = cleanText(combinedText);
                    const chunks = chunkText(cleanedText, 500, 50);
                    const relevantChunks = getRelevantChunks(chunks, question, 5);
                    const relevantTexts = relevantChunks.map(chunk => chunk.text);

                    const messages = buildPrompt(question, combinedText, relevantTexts);

                    const llmResponse = await callOpenAI({
                        messages,
                        temperature: 0.7,
                        maxTokens: 1000,
                    });

                    return {
                        question,
                        answer: llmResponse.answer,
                        sources: relevantTexts.slice(0, 2),
                        success: true,
                    };
                } catch (error) {
                    return {
                        question,
                        error: String(error),
                        success: false,
                    };
                }
            })
        );

        res.json({
            results,
            timestamp: new Date().toISOString(),
        });
    })
);

/**
 * POST /api/analyze
 * Analyze and extract key topics from content
 */
router.post(
    '/analyze',
    asyncHandler(async (req: Request, res: Response) => {
        const { content } = req.body;

        if (!content || typeof content !== 'string') {
            return res.status(400).json({
                error: 'Content string is required',
            });
        }

        const cleanedText = cleanText(content);
        const sentences = extractSentences(cleanedText, 5);

        const messages = buildPrompt(
            'What are the main topics and key points in this content? List them concisely.',
            cleanedText,
            sentences
        );

        const llmResponse = await callOpenAI({
            messages,
            temperature: 0.5,
            maxTokens: 500,
        });

        res.json({
            analysis: llmResponse.answer,
            keyParagraphs: sentences,
            contentLength: cleanedText.length,
            timestamp: new Date().toISOString(),
        });
    })
);

/**
 * GET /api/health
 * Health check for ask routes
 */
router.get('/health', (req: Request, res: Response) => {
    res.json({
        status: 'ok',
        service: 'ask-api',
        timestamp: new Date().toISOString(),
    });
});

export { router as askRouter };
