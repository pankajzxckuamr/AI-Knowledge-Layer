# 🧠 AI Knowledge Layer - Visual Cheat Sheet

## Quick Command Reference

```bash
# 🚀 First Time Only
bash setup.sh

# 🎯 Every Time You Want to Develop
bash dev.sh

# 📦 Build for Backend
cd backend && npm run build

# 🌐 Build for Website
cd website && npm run build

# 🔌 Build for Extension
cd extension && npm run build

# 🧪 Test Everything
npm test --prefix backend
npm test --prefix website

# 🐳 Docker Setup
docker-compose up

# 🚀 Deploy Backend
cd backend && npm start

# 🌐 Deploy Website
cd website && npm start
```

---

## 🏗️ Architecture at a Glance

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  User's Computer / Browser         ┃
┃                                    ┃
┃  ┌────────────────────────────┐  ┃
┃  │  Chrome Extension          │  ┃
┃  │  (Side Panel)              │  ┃
┃  │  • Extract page            │  ┃
┃  │  • Chat interface          │  ┃
┃  │  • Show answers            │  ┃
┃  └────────┬───────────────────┘  ┃
┃           │                       ┃
┃  ┌────────┴───────────────────┐  ┃
┃  │  React Website             │  ┃
┃  │  (http://localhost:5173)   │  ┃
┃  │  • Upload documents        │  ┃
┃  │  • Multi-doc chat          │  ┃
┃  │  • Beautiful UI            │  ┃
┃  └────────┬───────────────────┘  ┃
┗━━━━━━━━━━━┼━━━━━━━━━━━━━━━━━━━━━┛
            │ REST API (POST)
            │
┏━━━━━━━━━━━┴━━━━━━━━━━━━━━━━━━━━━┓
┃  Server / Cloud                   ┃
┃                                   ┃
┃  ┌─────────────────────────┐    ┃
┃  │ Express.js Backend      │    ┃
┃  │ (Port 3001)             │    ┃
┃  │                         │    ┃
┃  │ /api/ask                │    ┃
┃  │ /api/batch-ask          │    ┃
┃  │ /api/analyze            │    ┃
┃  │ /health                 │    ┃
┃  └───────────┬─────────────┘    ┃
┃              │ LLM API Call      ┃
┃              │                   ┃
┃  ┌───────────▼─────────────┐    ┃
┃  │  OpenAI / GPT-4         │    ┃
┃  │  (The AI Brain)         │    ┃
┃  └─────────────────────────┘    ┃
┗───────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

```
Question Asked
    ↓
Content Extraction
├─ Get visible text
├─ Remove noise
└─ Normalize format
    ↓
Chunking (500 chars)
├─ Split content
├─ Keep overlap
└─ Index chunks
    ↓
Relevance Filtering
├─ Calculate scores
├─ Keyword matching
└─ Top-5 chunks
    ↓
Smart Prompt Building
├─ System instruction
├─ Chat history
├─ Context chunks
└─ User question
    ↓
LLM Call (OpenAI)
├─ Send request
├─ Get response
└─ Track tokens
    ↓
Response Formatting
├─ Answer text
├─ Source excerpts
└─ Metadata
    ↓
Display to User
├─ Show answer
├─ Show sources
└─ Update history
```

---

## 🚀 Getting Started Flow

```
START
  ↓
[1] Run: bash setup.sh
     └─ Install deps
  ↓
[2] Add OPENAI_API_KEY to backend/.env
     └─ Optional (uses mocks if missing)
  ↓
[3] Run: bash dev.sh
     └─ Start all services
  ↓
[4] Open browser
     Website: http://localhost:5173
     Backend: http://localhost:3001
  ↓
[5] Try it!
     Test website
     Test extension
     Ask questions
  ↓
SUCCESS! 🎉
```

---

## 📂 Quick File Navigator

### Want to change...

**The AI prompts**
→ Edit: `backend/src/services/llmService.ts`

**Colors & styling**
→ Edit: `website/src/App.css` or `extension/src/styles.css`

**API endpoints**
→ Edit: `backend/src/routes/ask.ts`

**Website layout**
→ Edit: `website/src/App.tsx`

**Extension sidebar**
→ Edit: `extension/src/sidepanel.tsx`

**Content processing logic**
→ Edit: `backend/src/utils/contentProcessor.ts`

---

## 🔌 API Endpoints Reference

### Ask a Single Question
```bash
POST /api/ask
Content-Type: application/json

{
  "question": "What is the main topic?",
  "pageContent": {
    "title": "Example Page",
    "url": "https://example.com",
    "text": "Full page content text..."
  }
}

Response:
{
  "answer": "The main topic is...",
  "sources": ["Relevant excerpt 1", "Excerpt 2"],
  "metadata": {
    "pageTitle": "Example Page",
    "timestamp": "2024-01-01T12:00:00Z",
    "tokensUsed": 250
  }
}
```

### Batch Ask (Multiple Documents)
```bash
POST /api/batch-ask
Content-Type: application/json

{
  "questions": ["Q1?", "Q2?"],
  "contentItems": [
    {"title": "Doc1", "text": "...", "url": "..."},
    {"title": "Doc2", "text": "...", "url": "..."}
  ]
}
```

### Health Check
```bash
GET /api/health

Response:
{
  "status": "ok",
  "service": "ask-api"
}
```

---

## 🛠️ Troubleshooting Quick Map

```
Extension won't load?
  → Go to chrome://extensions
  → Enable Developer mode
  → Load unpacked → select extension/dist

Port already in use?
  → lsof -i :3001
  → kill -9 <PID>
  → npm run dev

No AI responses?
  → Check OPENAI_API_KEY in .env
  → Verify key starts with "sk_"
  → Check backend is running

Website can't reach API?
  → Verify http://localhost:3001 responds
  → Check VITE_BACKEND_URL in .env
  → Restart website

Content not extracted?
  → Check page has text content
  → Verify content.js is loaded
  → Check browser console for errors
```

---

## 📊 Three Services Summary

```
┌─────────────────────────────────────────────┐
│        CHROME EXTENSION                     │
├─────────────────────────────────────────────┤
│ Port:     Browser only                      │
│ Tech:     React + TypeScript + Vite         │
│ Does:     Extract page, show chat           │
│ Start:    npm run build (in extension/)     │
│ Load:     chrome://extensions/ → unpacked   │
│ Build:    ~150KB                            │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│        BACKEND API                          │
├─────────────────────────────────────────────┤
│ Port:     3001                              │
│ Tech:     Express.js + TypeScript           │
│ Does:     Process text, call LLM, respond   │
│ Start:    npm run dev (in backend/)         │
│ Test:     curl http://localhost:3001/health│
│ Endpoints: /api/ask, /batch-ask, /analyze  │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│        REACT WEBSITE                        │
├─────────────────────────────────────────────┤
│ Port:     5173                              │
│ Tech:     React + TypeScript + Vite         │
│ Does:     Upload docs, ask questions        │
│ Start:    npm run dev (in website/)         │
│ Visit:    http://localhost:5173             │
│ Build:    ~250KB                            │
└─────────────────────────────────────────────┘
```

---

## 🎯 Common Tasks

| Task | Command |
|------|---------|
| Initial setup | `bash setup.sh` |
| Start developing | `bash dev.sh` |
| Build extension | `cd extension && npm run build` |
| Build backend | `cd backend && npm run build` |
| Build website | `cd website && npm run build` |
| Deploy backend | `cd backend && npm start` |
| Deploy website | `cd website && npm start` |
| Docker setup | `docker-compose up` |
| Check backend | `curl http://localhost:3001/health` |
| Kill port 3001 | `lsof -i :3001 && kill -9 <PID>` |

---

## 📈 Feature Matrix

| Feature | Extension | Website | Backend |
|---------|-----------|---------|---------|
| Extract content | ✅ | ✅ | ✅ |
| Ask questions | ✅ | ✅ | ✅ |
| Chat history | ✅ | ✅ | ✅ |
| Show sources | ✅ | ✅ | ✅ |
| Multi-doc | ❌ | ✅ | ✅ |
| Beautiful UI | ✅ | ✅ | ❌ |
| API endpoints | ❌ | ❌ | ✅ |
| LLM calls | ❌ | ❌ | ✅ |

---

## 💡 Pro Tips

```
1. No AWS account needed yet → Works locally first
2. No OpenAI key yet? → Works with mock responses
3. Customize freely → All code is yours to change
4. Deploy anytime → See DEPLOY.md
5. Share publicly → It's ready for production
```

---

## 🔑 Key Environment Variables

```
Backend (.env):
├─ PORT=3001
├─ OPENAI_API_KEY=sk_...
└─ NODE_ENV=development

Extension (.env):
└─ VITE_BACKEND_URL=http://localhost:3001

Website (.env):
└─ VITE_API_URL=http://localhost:3001
```

---

## 🎓 Learning Order

```
Beginner
  ├─ Run setup.sh
  ├─ Try website (localhost:5173)
  ├─ Ask 5-10 questions
  └─ Read QUICKSTART.md

Intermediate
  ├─ Load extension
  ├─ Test on websites
  ├─ Read EXTENSION.md
  └─ Look at source code

Advanced
  ├─ Customize prompts
  ├─ Change LLM model
  ├─ Deploy backend
  └─ Publish extension
```

---

## 🚀 Deployment Checklist

```
Before Deploying:
☐ Test locally with bash dev.sh
☐ Read DEPLOY.md
☐ Set real OPENAI_API_KEY
☐ Update API URLs in extension
☐ Build all components
☐ Test in production mode

Deploying Backend:
☐ Docker image built
☐ Environment variables set
☐ Health check passing
☐ API responding

Deploying Website:
☐ npm run build complete
☐ dist/ folder ready
☐ Upload to Vercel/Netlify

Publishing Extension:
☐ Built and tested
☐ Manifest correct
☐ Submit to Chrome Web Store
☐ Wait for approval (~3 days)
```

---

## 📞 Help Quick Links

| Need | Go To |
|------|-------|
| 5-min setup | QUICKSTART.md |
| Getting started | GETTING_STARTED.md |
| Full overview | PROJECT_SUMMARY.md |
| Navigation | INDEX.md |
| Extension dev | EXTENSION.md |
| API details | BACKEND.md |
| Website info | WEBSITE.md |
| Deploy to prod | DEPLOY.md |
| Test & QA | TESTING.md |
| Roadmap | ROADMAP.md |

---

**You're Ready!** 🎉

Everything is set up. Documentation is complete. Code is ready.

**Start with:** `bash setup.sh && bash dev.sh`

Then visit: **http://localhost:5173**

Happy exploring! 🧠✨
