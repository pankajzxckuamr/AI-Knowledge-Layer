# 🧠 AI Knowledge Layer - Getting Started

## ⚡ Super Quick Start (Copy-Paste Ready)

```bash
# 1. Setup everything
bash setup.sh

# 2. Add your OpenAI key
echo "PORT=3001" >> backend/.env
echo "OPENAI_API_KEY=sk_your_key_here" >> backend/.env

# 3. Start all services
bash dev.sh

# 4. Open in browser
# Website: http://localhost:5173
# Backend: http://localhost:3001
# Extension: Load extension/dist/ in Chrome
```

Done! 🎉

---

## 🎯 What You Have

### 🔌 Chrome Extension
- Side panel that appears on any website
- Ask questions about the page
- Get AI-powered answers instantly
- See sources and context
- Full chat history

### 📦 Backend API
- Processes page content
- Calls OpenAI API
- Returns smart answers
- Handles errors gracefully
- Ready for production

### 🌐 Website
- Upload multiple documents
- Ask questions across all
- Beautiful chat interface
- Responsive design
- Works on mobile

---

## 📋 Installation Steps

### Prerequisites
- Node.js 16+ (get from nodejs.org)
- npm (comes with Node.js)
- Chrome browser

### Step 1: Initial Setup
```bash
# Run the setup script
bash setup.sh

# This will:
# ✅ Install all npm packages
# ✅ Create .env files
# ✅ Build the extension
```

### Step 2: Configure API Key
Get your OpenAI key from https://platform.openai.com/api-keys

```bash
# Edit backend/.env and add:
OPENAI_API_KEY=sk_your_actual_key_here
```

### Step 3: Start Development
```bash
# Start all services
bash dev.sh

# This starts:
# ✅ Backend (http://localhost:3001)
# ✅ Website (http://localhost:5173)
# ✅ Extension (watch mode)
```

### Step 4: Use the System
1. **Website**: Go to http://localhost:5173
2. **Extension**: Open any website, click extension icon
3. **Testing**: Try asking a question!

---

## 🧪 Quick Test

### Test the Website
```bash
# Already running at http://localhost:5173
# 1. Click "Add Content" → URL tab
# 2. Paste https://en.wikipedia.org/wiki/Artificial_intelligence
# 3. Type: "What is AI?"
# 4. See the answer!
```

### Test the API Directly
```bash
curl -X POST http://localhost:3001/api/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is this page about?",
    "pageContent": {
      "title": "Example",
      "url": "https://example.com",
      "text": "This is example content about AI and machine learning."
    }
  }'
```

### Test the Extension
1. Go to any website (e.g., wikipedia.org)
2. Click the extension icon (puzzle piece)
3. Ask "What is the main topic?"
4. See the answer in the side panel!

---

## 📁 Where Everything Is

```
backend/        → Node.js API (port 3001)
website/        → React app (port 5173)
extension/      → Chrome extension
shared/         → Common types
docs/           → All documentation

Key files:
├── setup.sh         → Run once to setup
├── dev.sh           → Run to start everything
├── INDEX.md         → Navigation guide
├── QUICKSTART.md    → 5-minute guide
└── PROJECT_SUMMARY → What you built
```

---

## 🛠️ Troubleshooting

### "npm: command not found"
→ Install Node.js from nodejs.org

### "Port 3001 is already in use"
→ Change PORT in backend/.env or kill the process:
```bash
lsof -i :3001
kill -9 <PID>
```

### "Extension won't load"
→ Go to chrome://extensions/ and click "Load unpacked"
→ Select the extension/dist/ folder

### "No AI responses, just mock"
→ Check your OPENAI_API_KEY in backend/.env
→ Key should start with "sk_"

### "Website can't reach API"
→ Make sure backend is running
→ Check VITE_BACKEND__URL in website/.env

---

## 🎯 Main Tasks

### I want to...

**...use it locally**
→ Follow "Super Quick Start" above

**...customize the prompts**
→ Edit `backend/src/services/llmService.ts`

**...change colors/styling**
→ Edit CSS in `website/src/App.css` or `extension/src/styles.css`

**...add a new feature**
→ Check ROADMAP.md for inspiration

**...deploy to production**
→ Read DEPLOY.md

**...understand how it works**
→ Read PROJECT_SUMMARY.md

**...develop the extension**
→ Read EXTENSION.md

**...work on the API**
→ Read BACKEND.md

**...build the website**
→ Read WEBSITE.md

---

## 📊 Project Architecture

```
User's Browser
    ↓
┌─────────────────────────────────┐     ┌──────────────────┐
│   Chrome Extension              │     │  React Website   │
│  (Sidebar Chat UI)              │────→│  (Multi-Doc)     │
└────────────────┬────────────────┘     └──────────────────┘
                 │
          POST /api/ask
                 │
                 ↓
        ┌──────────────────┐
        │  Express Backend │
        │  (Port 3001)     │
        │                  │
        │ • Content Chunk  │
        │ • LLM Prompt     │
        │ • Error Handle   │
        └────────┬─────────┘
                 │
          OpenAI API Call
                 │
                 ↓
        ┌──────────────────┐
        │  GPT (LLM)       │
        │  "The Brain"     │
        └──────────────────┘
```

---

## 🎓 Now What?

### Phase 1: Explore (Today)
- [ ] Run `bash setup.sh`
- [ ] Start with `bash dev.sh`
- [ ] Try the website
- [ ] Load the extension
- [ ] Ask some questions!

### Phase 2: Customize (This Week)
- [ ] Change the prompts
- [ ] Update the styling
- [ ] Test with your content
- [ ] Explore the code

### Phase 3: Deploy (Next Week)
- [ ] Follow DEPLOY.md
- [ ] Set up a server
- [ ] Publish the extension
- [ ] Share with users!

---

## 💡 Pro Tips

1. **No API key?** Don't worry, it uses mock responses
2. **Want to test fast?** Use short content
3. **Monitor costs**: Check token usage in logs
4. **Customize freely**: All code is yours
5. **Share easily**: Website works everywhere

---

## 📞 Need Help?

| Question | Answer |
|----------|--------|
| How do I start? | Run `bash setup.sh` then `bash dev.sh` |
| Where's the docs? | Read INDEX.md for full navigation |
| How does it work? | See PROJECT_SUMMARY.md |
| How do I deploy? | Read DEPLOY.md |
| Can I modify it? | Yes! It's fully open |
| Is it secure? | Yes, tested and documented |

---

## ✨ Features Ready Now

✅ Extract webpage content  
✅ Ask questions with AI  
✅ See answer sources  
✅ Maintain chat history  
✅ Multi-document support  
✅ Beautiful UI  
✅ Production-ready code  
✅ Full documentation  

---

## 🚀 You're Ready!

Environment is set up. Documentation is complete. Code is ready.

**Time to build!** 🧠

Start with:
```bash
bash setup.sh && bash dev.sh
```

Then visit:
- http://localhost:5173 (Website)
- Any website (Extension)
- http://localhost:3001 (API)

Enjoy! 🎉

---

**Need more detail?** Check INDEX.md for complete navigation.
