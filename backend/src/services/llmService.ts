/**
 * LLM service for calling OpenAI API
 */

import axios from 'axios';

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export interface LLMRequest {
    messages: ChatMessage[];
    temperature?: number;
    maxTokens?: number;
}

export interface LLMResponse {
    answer: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
}

/**
 * Call OpenAI API (fallback to mock if no API key)
 */
export async function callOpenAI(request: LLMRequest): Promise<LLMResponse> {
    const apiKey = process.env.OPENAI_API_KEY;

    // If no API key, use mock response
    if (!apiKey) {
        return getMockResponse(request);
    }

    try {
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-3.5-turbo',
                messages: request.messages,
                temperature: request.temperature || 0.7,
                max_tokens: request.maxTokens || 1000,
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        const content = response.data.choices[0]?.message?.content || '';
        const usage = response.data.usage || {};

        return {
            answer: content,
            usage: {
                promptTokens: usage.prompt_tokens || 0,
                completionTokens: usage.completion_tokens || 0,
                totalTokens: usage.total_tokens || 0,
            },
        };
    } catch (error) {
        console.error('OpenAI API Error:', error);
        // Fallback to mock response
        return getMockResponse(request);
    }
}

/**
 * Get mock response (for development/testing)
 */
function getMockResponse(request: LLMRequest): LLMResponse {
    const question = request.messages[request.messages.length - 1]?.content || '';

    const mockAnswers: { [key: string]: string } = {
        'default': 'Based on the page content and general knowledge, here\'s what I found...',
        'explain': 'This concept is important because...',
        'how': 'Here\'s how you can do that...',
        'why': 'The reason for this is...',
    };

    let answer = mockAnswers['default'];
    for (const [key, value] of Object.entries(mockAnswers)) {
        if (question.toLowerCase().includes(key)) {
            answer = value;
            break;
        }
    }

    return {
        answer: `${answer}\n\n📌 Note: This is a mock response. Add OPENAI_API_KEY to use real AI.`,
        usage: {
            promptTokens: 100,
            completionTokens: 100,
            totalTokens: 200,
        },
    };
}

/**
 * Build a smart prompt with context
 */
export function buildPrompt(
    question: string,
    pageContent: string,
    relevantExcerpts: string[],
    chatHistory: ChatMessage[] = []
): ChatMessage[] {
    const messages: ChatMessage[] = [
        {
            role: 'system',
            content: `You are an AI assistant that helps users learn and explore webpages. 
      
      When answering:
      1. First, try to answer using the provided page content
      2. If page content doesn't have enough info, use your general knowledge
      3. Always be clear about whether information comes from the page or your general knowledge
      4. Format your response with clear sections:
         - "From the page:" for page-specific information
         - "Additional explanation:" for general knowledge
      5. Be concise but informative`,
        },
    ];

    // Add chat history for context
    messages.push(...chatHistory);

    // Add current question with context
    const contextString = relevantExcerpts.length > 0
        ? `\n\nRelevant page excerpts:\n${relevantExcerpts.map((ex, idx) => `${idx + 1}. "${ex}"`).join('\n')}`
        : '';

    messages.push({
        role: 'user',
        content: `Question: ${question}${contextString}`,
    });

    return messages;
}
