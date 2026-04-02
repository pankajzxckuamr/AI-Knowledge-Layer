# 🧠 AI Knowledge Layer - Extension Developer Guide

## 📖 Extension Architecture

The extension is built with **Manifest V3** and has three main components:

### 1. **Content Script** (`content.ts`)
- Runs on every webpage
- Extracts visible text and page structure
- Communicates with background service worker

### 2. **Background Service Worker** (`background.ts`)
- Manages tab contexts and chat history
- Routes messages between content script and side panel
- Communicates with backend API

### 3. **Side Panel UI** (`sidepanel.tsx`)
- React-based user interface
- Real-time chat with the AI
- Displays source attribution

## 🔄 Message Flow

```
[User Question in Side Panel]
         ↓
[Send to Background Script]
         ↓
[Request Content from Page]
         ↓
[POST /api/ask to Backend]
         ↓
[Process with LLM]
         ↓
[Return Answer + Sources]
         ↓
[Display in Side Panel]
```

## 🛠️ Building & Loading

### Build the extension:
```bash
cd extension
npm install
npm run build
```

### Load in Chrome:
1. Go to `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the `dist/` folder

## 📦 Key Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration |
| `src/content.ts` | Page content extraction |
| `src/background.ts` | Message routing & API calls |
| `src/sidepanel.tsx` | Chat UI component |
| `src/styles.css` | Side panel styling |

## 🔌 API Integration

The extension communicates with the backend via:

- **Endpoint**: `POST /api/ask`
- **Backend URL**: From `VITE_BACKEND_URL` environment variable
- **Timeout**: 30 seconds per request

## 💾 Storage

- **Session Storage**: Page content (per tab, cleared on close)
- **Local Storage**: User preferences (if added)
- **Chrome Storage API**: Future - sync settings across devices

## 🎯 Tab Context Management

Each tab maintains its own context:
```typescript
interface TabContext {
  url: string;
  pageContent: PageContent;
  chatHistory: ChatMessage[];
}
```

Contexts are cleaned up when tabs are closed.

## ⚙️ Environment Variables

Create `.env` in the `extension/` folder:

```
VITE_BACKEND_URL=http://localhost:3001
```

## 🚀 Future Enhancements

- [ ] PDF inline annotations
- [ ] Page highlighting for source text
- [ ] Export chat as PDF
- [ ] Multi-language support
- [ ] Custom LLM selection
- [ ] Conversation sharing

---

**Need help?** Check the main README.md in the root directory.
