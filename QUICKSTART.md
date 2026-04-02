# ⚡ Quick Start Guide

Get up and running in **5 minutes**!

## 🎯 The 5-Minute Setup

### 1. Backend (Terminal 1)
```bash
cd backend
npm install
echo "PORT=3001
OPENAI_API_KEY=sk_test_123" > .env
npm run dev
```
✅ Backend running on `http://localhost:3001`

### 2. Website (Terminal 2)
```bash
cd website
npm install
npm run dev
```
✅ Website running on `http://localhost:5173`

### 3. Extension (Terminal 3)
```bash
cd extension
npm install
npm run build
```
✅ Built! Go to `chrome://extensions/` → Load unpacked → select `dist/`

## 🧪 Test It Out

### Test Backend
```bash
curl -X POST http://localhost:3001/api/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is AI?",
    "pageContent": {
      "title": "Test Page",
      "url": "http://example.com",
      "text": "AI is artificial intelligence"
    }
  }'
```

### Test Website
1. Open `http://localhost:5173`
2. Click "Add Content" → URL tab
3. Paste a website URL
4. Ask a question!

### Test Extension
1. Visit any website
2. Click the extension icon
3. Ask a question about the page
4. See AI-powered answer!

## 📁 Project Structure

```
ai-knowledge-layer/
├── extension/          ← Chrome extension (Manifest V3)
│   ├── src/
│   │   ├── content.ts      (Page extraction)
│   │   ├── background.ts   (Message routing)
│   │   └── sidepanel.tsx   (Chat UI)
│   └── manifest.json
│
├── backend/            ← Node.js API
│   ├── src/
│   │   ├── server.ts       (Express app)
│   │   ├── routes/ask.ts   (/api/ask endpoint)
│   │   ├── services/       (LLM logic)
│   │   └── utils/          (Content processing)
│   └── package.json
│
├── website/            ← React learning platform
│   ├── src/
│   │   ├── App.tsx         (Main app)
│   │   ├── components/     (UI components)
│   │   └── App.css         (Styling)
│   └── package.json
│
├── shared/             ← Common types
│   └── types.ts
│
├── README.md           ← Project overview
├── EXTENSION.md        ← Extension guide
├── BACKEND.md          ← API guide
├── WEBSITE.md          ← Website guide
├── DEPLOY.md           ← Deployment guide
└── QUICKSTART.md       ← This file!
```

## 🎓 Architecture Overview

```
┌─────────────────────────────────────────────┐
│         Chrome Extension (Manifest V3)       │
│  • Content extraction from webpages          │
│  • Beautiful side panel UI                   │
│  • Fast, lightweight                         │
└────────────────┬────────────────────────────┘
                 │
        POST /api/ask
                 │
                 ↓
┌─────────────────────────────────────────────┐
│       Node.js Express Backend (Port 3001)    │
│  • Content chunking & filtering              │
│  • LLM prompt engineering                    │
│  • OpenAI API integration                    │
└────────────────┬────────────────────────────┘
                 │
        Batch analysis
                 │
                 ↓
┌─────────────────────────────────────────────┐
│      React Website (Port 5173)               │
│  • Multi-document upload                     │
│  • Chat interface                            │
│  • Compare & analyze content                 │
└─────────────────────────────────────────────┘
```

## 🚀 Key Features

### 🧠 Smart Content Understanding
- Automatically chunks text into manageable pieces
- Filters relevant content based on questions
- Separates "from page" vs "general knowledge"

### 💬 Conversational AI
- Maintains chat history per tab
- Follows up naturally on previous questions
- Understands context

### 📌 Source Attribution
- Always shows where answers come from
- Links back to original excerpts
- Full transparency

### 📱 Multi-format Support
- **Websites**: Direct URL scraping
- **YouTube**: Extract transcripts
- **PDFs**: Full text parsing (future)

## 🔧 Customization

### Change the AI Model
Edit `backend/src/services/llmService.ts`:
```typescript
model: 'gpt-4' // Change from gpt-3.5-turbo
```

### Adjust Content Chunking
Edit `backend/src/utils/contentProcessor.ts`:
```typescript
const chunkSize = 800; // Increase for longer context
const overlap = 100;   // More overlap = better coherence
```

### Branding
Update logos in `extension/icons/` and colors in CSS files.

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check port 3001 is free: `lsof -i :3001` |
| Extension won't load | Check manifest.json syntax, rebuild with `npm run build` |
| API calls fail | Verify `VITE_BACKEND_URL` matches backend URL |
| No AI responses | Check `OPENAI_API_KEY` is set (falls back to mock if not) |
| Website slow | Clear cache, check API response time with `curl` |

## 📚 Learning Resources

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/mv3/)
- [React Docs](https://react.dev/)
- [OpenAI API](https://platform.openai.com/docs)
- [Express.js](https://expressjs.com/)

## 🤝 Next Steps

After basic setup:

1. **Add real OpenAI API key** (currently uses mocks)
2. **Customize LLM prompts** to your needs
3. **Deploy backend** to production
4. **Publish extension** to Chrome Web Store
5. **Host website** on Vercel/Netlify

## 💡 Pro Tips

1. **Test without API key**: Works with mock responses!
2. **Monitor token usage**: Check backend logs for costs
3. **Cache responses**: Same question = same fast answer
4. **Use batch endpoint**: Process multiple questions faster
5. **Custom prompts**: Edit system messages for domain-specific use

## 🎉 You're All Set!

The system is now:
- ✅ Extracting webpage content
- ✅ Processing with AI
- ✅ Returning smart answers
- ✅ Showing sources

**Start exploring!** Open the website or click the extension and ask away! 🚀

---

**Questions?** Check the detailed guides:
- [Backend API](./BACKEND.md) - All endpoints explained
- [Extension](./EXTENSION.md) - Chrome extension internals
- [Website](./WEBSITE.md) - Full platform features
- [Deployment](./DEPLOY.md) - Production setup

**Status**: Ready to build! ⚡
