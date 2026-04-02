# 🔌 AI Knowledge Layer - Backend API Guide

## 📚 API Endpoints

### 1. **POST /api/ask** - Single Question
Main endpoint for answering questions about page content.

**Request:**
```json
{
  "question": "What is the main topic?",
  "pageContent": {
    "title": "Page Title",
    "url": "https://example.com",
    "text": "Full page text content..."
  },
  "chatHistory": [
    {"role": "user", "content": "Previous question?"},
    {"role": "assistant", "content": "Previous answer"}
  ]
}
```

**Response:**
```json
{
  "answer": "Detailed answer from AI",
  "sources": ["Key excerpt 1", "Key excerpt 2"],
  "metadata": {
    "pageTitle": "Page Title",
    "timestamp": "2024-01-01T12:00:00Z",
    "tokensUsed": 250
  }
}
```

### 2. **POST /api/batch-ask** - Multiple Questions
Analyze multiple documents with multiple questions.

**Request:**
```json
{
  "questions": ["Q1?", "Q2?"],
  "contentItems": [
    {"title": "Doc1", "text": "Content 1", "url": "url1"},
    {"title": "Doc2", "text": "Content 2", "url": "url2"}
  ]
}
```

**Response:**
```json
{
  "results": [
    {"question": "Q1?", "answer": "...", "success": true},
    {"question": "Q2?", "answer": "...", "success": true}
  ],
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 3. **POST /api/analyze** - Content Analysis
Extract key topics and main points.

**Request:**
```json
{
  "content": "Full content to analyze..."
}
```

**Response:**
```json
{
  "analysis": "Key topics and insights...",
  "keyParagraphs": ["Para 1", "Para 2"],
  "contentLength": 5000,
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 4. **GET /api/health** - Health Check
Verify the API is running.

**Response:**
```json
{
  "status": "ok",
  "service": "ask-api",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## 🔐 Security Considerations

- ✅ CORS enabled for localhost (configure for production)
- ✅ Request size limits (50MB for JSON)
- ✅ Error handling with sanitized messages
- ⚠️ **TODO**: Rate limiting per IP/API key
- ⚠️ **TODO**: Add authentication for sensitive deployments

## ⚙️ Configuration

### Environment Variables

```bash
# Server
PORT=3001
NODE_ENV=development

# LLM
OPENAI_API_KEY=sk_...
```

### Content Processing Settings

In `src/utils/contentProcessor.ts`:
- **Chunk Size**: 500 characters (configurable)
- **Overlap**: 50 characters (for context)
- **Max Relevant Chunks**: 5 (per question)
- **Max Sentences**: 3 (per chunk)

## 🧠 LLM Integration

### Supported Models

- **OpenAI GPT-3.5 Turbo** (default)
- **Custom endpoint** (can be extended)

### Prompt Engineering

The backend automatically:
1. ✅ Chunks content into manageable pieces
2. ✅ Filters relevant chunks via keyword matching
3. ✅ Builds context-aware prompts
4. ✅ Separates page-specific from general knowledge

Example prompt structure:
```
[System: You are an AI assistant...]
[Chat History]
[Context: Relevant excerpts]
[Question: User's question]
```

## 📊 Content Processing Pipeline

```
Raw Page Text
    ↓
Clean & Normalize (remove extra whitespace)
    ↓
Split into Chunks (500 chars + 50 char overlap)
    ↓
Calculate Relevance Scores (keyword matching)
    ↓
Filter & Rank Top Chunks
    ↓
Extract Key Sentences
    ↓
Build Prompt with Context
    ↓
Call LLM API
    ↓
Return Answer + Sources
```

## 🚀 Performance Tips

1. **Reduce context size** - Only send relevant excerpts
2. **Use batch endpoint** - Process multiple questions together
3. **Enable caching** - Cache LLM responses for identical questions
4. **Monitor tokens** - Watch API usage in metadata

## 🐛 Troubleshooting

### Issue: "No OpenAI API key"
- Solution: Add `OPENAI_API_KEY` to `.env`
- Note: Falls back to mock responses without key

### Issue: Slow responses
- Solution: Check `VITE_BACKEND_URL` configuration
- Solution: Reduce content size before sending
- Solution: Use batch endpoint for efficiency

### Issue: Content extraction fails
- Check if page has enough text content
- Verify `pageContent.text` is not empty

## 📈 Monitoring & Logging

All requests are logged to console with:
- ✅ Request type and endpoint
- ✅ Processing time
- ✅ Token usage
- ✅ Error details

Example:
```
[/api/ask] Processing question...
[/api/ask] Chunks: 5, Relevant: 2
[/api/ask] Tokens used: 250
[/api/ask] Response time: 1.2s
```

## 🔗 Related Documentation

- [Main README](./README.md) - Project overview
- [Extension Guide](./EXTENSION.md) - Extension development
- [Website Guide](./WEBSITE.md) - Website features

---

**Status**: Production-ready with improvements needed for scale.
